from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Form, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone, timedelta
from passlib.context import CryptContext
import jwt
import aiofiles
import json

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# JWT Configuration
SECRET_KEY = os.environ.get('SECRET_KEY', 'your-secret-key-change-in-production')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# WebSocket Connection Manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: Dict[str, WebSocket] = {}
        self.user_connections: Dict[str, str] = {}  # user_id -> connection_id mapping

    async def connect(self, websocket: WebSocket, user_id: str, connection_id: str):
        await websocket.accept()
        self.active_connections[connection_id] = websocket
        self.user_connections[user_id] = connection_id
        logger.info(f"WebSocket connected: {user_id} ({connection_id})")

    def disconnect(self, connection_id: str, user_id: str = None):
        if connection_id in self.active_connections:
            del self.active_connections[connection_id]
        if user_id and user_id in self.user_connections:
            del self.user_connections[user_id]
        logger.info(f"WebSocket disconnected: {connection_id}")

    async def send_personal_notification(self, user_id: str, notification: dict):
        """Send notification to a specific user"""
        connection_id = self.user_connections.get(user_id)
        if connection_id and connection_id in self.active_connections:
            try:
                await self.active_connections[connection_id].send_json(notification)
                logger.info(f"Sent notification to {user_id}: {notification['type']}")
            except Exception as e:
                logger.error(f"Error sending notification to {user_id}: {e}")
                self.disconnect(connection_id, user_id)

    async def broadcast(self, notification: dict, exclude_user: str = None):
        """Broadcast notification to all connected users except one"""
        for user_id, connection_id in list(self.user_connections.items()):
            if user_id != exclude_user:
                await self.send_personal_notification(user_id, notification)

manager = ConnectionManager()

# Helper Functions
def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def generate_user_id(user_type: str, count: int) -> str:
    """Generate unique user ID: IN001010, SP001010, RS001010, MN001010"""
    type_codes = {
        'investor': 'IN',
        'startup': 'SP',
        'researcher': 'RS',
        'mentor': 'MN'
    }
    code = type_codes.get(user_type, 'US')
    return f"{code}{str(count).zfill(2)}1010"

# Pydantic Models
class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class InvestorSignup(BaseModel):
    firstName: str
    lastName: str
    email: EmailStr
    password: str
    investmentType: str
    countryCode: str
    phone: str
    location: str
    investmentPreference: str
    industries: List[str]
    expertise: str
    about: str
    equityRange: str

class StartupSignup(BaseModel):
    firstName: str
    lastName: str
    email: EmailStr
    password: str
    sector: str
    countryCode: str
    phone: str
    location: str
    companyName: str
    description: str
    fundingValue: str
    size: str
    industryType: str
    stage: str
    currentFunding: str
    otherFunding: Optional[str] = None

class ResearcherSignup(BaseModel):
    firstName: str
    lastName: str
    email: EmailStr
    password: str
    countryCode: str
    phone: str
    location: str
    institution: str
    otherInstitution: Optional[str] = None
    researchInterests: List[str]
    publications: List[str]
    about: str
    experience: str

class MentorSignup(BaseModel):
    firstName: str
    lastName: str
    email: EmailStr
    password: str
    countryCode: str
    phone: str
    location: str
    institution: str
    otherInstitution: Optional[str] = None
    researchInterests: List[str]  # Using for expertise
    publications: List[str]  # Using for links
    about: str
    experience: str

# Authentication Routes
@api_router.post("/auth/login")
async def login(credentials: LoginRequest):
    # Check in all user collections
    user = None
    user_type = None
    
    collections = [
        ('investors', 'investor'),
        ('startups', 'startup'),
        ('researchers', 'researcher'),
        ('mentors', 'mentor')
    ]
    
    for collection_name, utype in collections:
        found_user = await db[collection_name].find_one({"email": credentials.email}, {"_id": 0})
        if found_user:
            user = found_user
            user_type = utype
            break
    
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if not verify_password(credentials.password, user['password']):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Create access token
    access_token = create_access_token(data={"sub": user['email'], "user_id": user['userId'], "user_type": user_type})
    
    # Return user data without password
    user_data = {k: v for k, v in user.items() if k != 'password'}
    user_data['userType'] = user_type
    
    return {
        "success": True,
        "token": access_token,
        "user": user_data
    }

@api_router.post("/auth/signup/investor")
async def signup_investor(investor: InvestorSignup):
    # Check if email already exists
    existing = await db.investors.find_one({"email": investor.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Generate user ID
    count = await db.investors.count_documents({}) + 1
    user_id = generate_user_id('investor', count)
    
    # Hash password
    hashed_pwd = hash_password(investor.password)
    
    # Create user document
    user_doc = investor.model_dump()
    user_doc['password'] = hashed_pwd
    user_doc['userId'] = user_id
    user_doc['createdAt'] = datetime.now(timezone.utc).isoformat()
    
    await db.investors.insert_one(user_doc)
    
    # Create access token
    access_token = create_access_token(data={"sub": investor.email, "user_id": user_id, "user_type": "investor"})
    
    return {
        "success": True,
        "token": access_token,
        "user": {
            "userId": user_id,
            "firstName": investor.firstName,
            "lastName": investor.lastName,
            "email": investor.email,
            "userType": "investor"
        }
    }

@api_router.post("/auth/signup/startup")
async def signup_startup(
    firstName: str = Form(...),
    lastName: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    sector: str = Form(...),
    countryCode: str = Form(...),
    phone: str = Form(...),
    location: str = Form(...),
    companyName: str = Form(...),
    description: str = Form(...),
    fundingValue: str = Form(...),
    size: str = Form(...),
    industryType: str = Form(...),
    stage: str = Form(...),
    currentFunding: str = Form(...),
    otherFunding: Optional[str] = Form(None),
    startupDetails: Optional[UploadFile] = File(None)
):
    # Check if email already exists
    existing = await db.startups.find_one({"email": email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Generate user ID
    count = await db.startups.count_documents({}) + 1
    user_id = generate_user_id('startup', count)
    
    # Hash password
    hashed_pwd = hash_password(password)
    
    # Save uploaded file if present
    file_path = None
    if startupDetails:
        upload_dir = Path("/app/backend/uploads")
        upload_dir.mkdir(exist_ok=True)
        file_path = f"uploads/{user_id}_{startupDetails.filename}"
        async with aiofiles.open(f"/app/backend/{file_path}", 'wb') as out_file:
            content = await startupDetails.read()
            await out_file.write(content)
    
    # Create user document
    user_doc = {
        "userId": user_id,
        "firstName": firstName,
        "lastName": lastName,
        "email": email,
        "password": hashed_pwd,
        "sector": sector,
        "countryCode": countryCode,
        "phone": phone,
        "location": location,
        "companyName": companyName,
        "description": description,
        "fundingValue": fundingValue,
        "size": size,
        "industryType": industryType,
        "stage": stage,
        "currentFunding": currentFunding,
        "otherFunding": otherFunding,
        "startupDetailsFile": file_path,
        "createdAt": datetime.now(timezone.utc).isoformat()
    }
    
    await db.startups.insert_one(user_doc)
    
    # Create access token
    access_token = create_access_token(data={"sub": email, "user_id": user_id, "user_type": "startup"})
    
    return {
        "success": True,
        "token": access_token,
        "user": {
            "userId": user_id,
            "firstName": firstName,
            "lastName": lastName,
            "email": email,
            "userType": "startup"
        }
    }

@api_router.post("/auth/signup/researcher")
async def signup_researcher(researcher: ResearcherSignup):
    # Check if email already exists
    existing = await db.researchers.find_one({"email": researcher.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Generate user ID
    count = await db.researchers.count_documents({}) + 1
    user_id = generate_user_id('researcher', count)
    
    # Hash password
    hashed_pwd = hash_password(researcher.password)
    
    # Create user document
    user_doc = researcher.model_dump()
    user_doc['password'] = hashed_pwd
    user_doc['userId'] = user_id
    user_doc['createdAt'] = datetime.now(timezone.utc).isoformat()
    
    await db.researchers.insert_one(user_doc)
    
    # Create access token
    access_token = create_access_token(data={"sub": researcher.email, "user_id": user_id, "user_type": "researcher"})
    
    return {
        "success": True,
        "token": access_token,
        "user": {
            "userId": user_id,
            "firstName": researcher.firstName,
            "lastName": researcher.lastName,
            "email": researcher.email,
            "userType": "researcher"
        }
    }

@api_router.post("/auth/signup/mentor")
async def signup_mentor(mentor: MentorSignup):
    # Check if email already exists
    existing = await db.mentors.find_one({"email": mentor.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Generate user ID
    count = await db.mentors.count_documents({}) + 1
    user_id = generate_user_id('mentor', count)
    
    # Hash password
    hashed_pwd = hash_password(mentor.password)
    
    # Create user document
    user_doc = mentor.model_dump()
    user_doc['password'] = hashed_pwd
    user_doc['userId'] = user_id
    user_doc['createdAt'] = datetime.now(timezone.utc).isoformat()
    
    await db.mentors.insert_one(user_doc)
    
    # Create access token
    access_token = create_access_token(data={"sub": mentor.email, "user_id": user_id, "user_type": "mentor"})
    
    return {
        "success": True,
        "token": access_token,
        "user": {
            "userId": user_id,
            "firstName": mentor.firstName,
            "lastName": mentor.lastName,
            "email": mentor.email,
            "userType": "mentor"
        }
    }

@api_router.get("/")
async def root():
    return {"message": "Connect At API is running"}

# WebSocket endpoint
@app.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: str):
    connection_id = str(uuid.uuid4())
    await manager.connect(websocket, user_id, connection_id)
    
    # Send welcome notification
    await manager.send_personal_notification(user_id, {
        "type": "system",
        "message": "Connected to real-time notifications",
        "timestamp": datetime.now(timezone.utc).isoformat()
    })
    
    try:
        while True:
            # Keep connection alive and handle incoming messages
            data = await websocket.receive_text()
            # Echo back for heartbeat
            await websocket.send_json({"type": "pong", "timestamp": datetime.now(timezone.utc).isoformat()})
    except WebSocketDisconnect:
        manager.disconnect(connection_id, user_id)
    except Exception as e:
        logger.error(f"WebSocket error for {user_id}: {e}")
        manager.disconnect(connection_id, user_id)

# Notification endpoints
@api_router.post("/notifications/connection-request")
async def send_connection_request_notification(data: dict):
    """Send notification when someone sends a connection request"""
    notification = {
        "id": str(uuid.uuid4()),
        "type": "connection_request",
        "title": "New Connection Request",
        "message": f"{data.get('from_name')} wants to connect with you",
        "from_user": data.get('from_user'),
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "read": False,
        "avatar": data.get('avatar', '')
    }
    
    # Save to database
    await db.notifications.insert_one({
        **notification,
        "to_user": data.get('to_user')
    })
    
    # Send real-time notification
    await manager.send_personal_notification(data.get('to_user'), notification)
    
    return {"success": True, "notification": notification}

@api_router.post("/notifications/message")
async def send_message_notification(data: dict):
    """Send notification when someone sends a message"""
    notification = {
        "id": str(uuid.uuid4()),
        "type": "message",
        "title": "New Message",
        "message": f"{data.get('from_name')}: {data.get('preview', 'Sent you a message')}",
        "from_user": data.get('from_user'),
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "read": False,
        "avatar": data.get('avatar', '')
    }
    
    await db.notifications.insert_one({
        **notification,
        "to_user": data.get('to_user')
    })
    
    await manager.send_personal_notification(data.get('to_user'), notification)
    
    return {"success": True, "notification": notification}

@api_router.post("/notifications/post-engagement")
async def send_post_engagement_notification(data: dict):
    """Send notification when someone likes or comments on a post"""
    action = data.get('action', 'liked')  # liked, commented
    notification = {
        "id": str(uuid.uuid4()),
        "type": "engagement",
        "title": f"Post {action.capitalize()}",
        "message": f"{data.get('from_name')} {action} your post",
        "from_user": data.get('from_user'),
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "read": False,
        "avatar": data.get('avatar', '')
    }
    
    await db.notifications.insert_one({
        **notification,
        "to_user": data.get('to_user')
    })
    
    await manager.send_personal_notification(data.get('to_user'), notification)
    
    return {"success": True, "notification": notification}

@api_router.get("/notifications/{user_id}")
async def get_notifications(user_id: str):
    """Get all notifications for a user"""
    notifications = await db.notifications.find(
        {"to_user": user_id},
        {"_id": 0}
    ).sort("timestamp", -1).limit(50).to_list(50)
    
    unread_count = len([n for n in notifications if not n.get('read', False)])
    
    return {
        "notifications": notifications,
        "unread_count": unread_count
    }

@api_router.put("/notifications/{notification_id}/read")
async def mark_notification_read(notification_id: str):
    """Mark a notification as read"""
    result = await db.notifications.update_one(
        {"id": notification_id},
        {"$set": {"read": True}}
    )
    return {"success": result.modified_count > 0}

@api_router.delete("/notifications/{notification_id}")
async def delete_notification(notification_id: str):
    """Delete a notification"""
    result = await db.notifications.delete_one({"id": notification_id})
    return {"success": result.deleted_count > 0}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()