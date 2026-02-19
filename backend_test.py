#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime
import time
import random
import string

class ConnectAtAPITester:
    def __init__(self):
        self.base_url = "https://hub-nexus-2.preview.emergentagent.com/api"
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []
        self.test_user_emails = []  # Track created emails for cleanup

    def log_result(self, test_name, success, details=""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {test_name} - PASSED")
        else:
            print(f"❌ {test_name} - FAILED: {details}")
        
        self.test_results.append({
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        default_headers = {'Content-Type': 'application/json'}
        
        if headers:
            default_headers.update(headers)
        
        if self.token:
            default_headers['Authorization'] = f'Bearer {self.token}'

        print(f"\n🔍 Testing {name}...")
        print(f"📍 URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=default_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=default_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=default_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=default_headers, timeout=10)

            print(f"📊 Status Code: {response.status_code}")
            
            success = response.status_code == expected_status
            
            if success:
                self.log_result(name, True)
                try:
                    return success, response.json()
                except:
                    return success, {}
            else:
                error_details = f"Expected {expected_status}, got {response.status_code}"
                try:
                    if response.text:
                        error_details += f" - Response: {response.text[:200]}"
                except:
                    pass
                self.log_result(name, False, error_details)
                return False, {}

        except requests.exceptions.Timeout:
            self.log_result(name, False, "Request timeout")
            return False, {}
        except requests.exceptions.ConnectionError:
            self.log_result(name, False, "Connection error - server may be down")
            return False, {}
        except Exception as e:
            self.log_result(name, False, f"Exception: {str(e)}")
            return False, {}

    def generate_test_user_data(self, user_type):
        """Generate test user data"""
        timestamp = str(int(time.time()))
        random_suffix = ''.join(random.choices(string.ascii_lowercase + string.digits, k=4))
        
        base_data = {
            "firstName": f"Test{user_type.capitalize()}",
            "lastName": f"User{timestamp}",
            "email": f"test{user_type}_{timestamp}_{random_suffix}@example.com",
            "password": "TestPassword123!",
            "countryCode": "+1",
            "phone": "1234567890",
            "location": "San Francisco, CA"
        }
        
        self.test_user_emails.append(base_data["email"])
        
        if user_type == "investor":
            base_data.update({
                "investmentType": "angel",
                "investmentPreference": "angel",
                "industries": ["fintech"],
                "expertise": "SaaS, Mobile Apps, AI, Blockchain",
                "about": "I am an experienced angel investor with over 10 years in the fintech space. I have successfully invested in more than 50 startups and have a strong track record of helping companies scale from seed to Series A. My expertise lies in financial technology, particularly in payment systems, digital banking, and cryptocurrency platforms.",
                "equityRange": "1-5"
            })
        elif user_type == "startup":
            base_data.update({
                "sector": "fintech",
                "companyName": f"TestStartup{timestamp}",
                "description": "We are a revolutionary fintech startup focused on democratizing access to financial services through innovative blockchain technology. Our platform connects underbanked populations with modern financial tools, enabling seamless cross-border payments, micro-lending, and digital asset management.",
                "fundingValue": "5000000",
                "size": "1-20",
                "industryType": "service",
                "stage": "idea",
                "currentFunding": "bootstrapped"
            })
        elif user_type == "researcher":
            base_data.update({
                "institution": "stanford",
                "researchInterests": ["AI", "Blockchain", "Fintech"],
                "publications": ["https://example.com/paper1", "https://example.com/paper2"],
                "about": "I am a research scientist with a PhD in Computer Science from Stanford University, specializing in artificial intelligence and blockchain technology. My research focuses on developing secure and scalable blockchain solutions for financial applications. I have published over 20 papers in top-tier conferences and journals.",
                "experience": "5-10"
            })
        elif user_type == "mentor":
            base_data.update({
                "institution": "mit",
                "researchInterests": ["Entrepreneurship", "Technology", "Innovation"],
                "publications": ["https://example.com/article1", "https://example.com/article2"],
                "about": "I am a serial entrepreneur and mentor with over 15 years of experience building and scaling technology companies. I have successfully founded three startups, with two successful exits. Currently, I serve as a mentor at several accelerators and actively invest in early-stage technology companies.",
                "experience": "15+"
            })
        
        return base_data

    def test_api_health(self):
        """Test if API is running"""
        success, response = self.run_test(
            "API Health Check",
            "GET",
            "",
            200
        )
        return success

    def test_investor_signup(self):
        """Test investor signup"""
        investor_data = self.generate_test_user_data("investor")
        success, response = self.run_test(
            "Investor Signup",
            "POST",
            "auth/signup/investor",
            200,
            data=investor_data
        )
        
        if success and response.get('token'):
            self.token = response['token']
            return response.get('user', {})
        return None

    def test_startup_signup(self):
        """Test startup signup with multipart form data"""
        startup_data = self.generate_test_user_data("startup")
        
        # Send as multipart form data
        url = f"{self.base_url}/auth/signup/startup"
        print(f"\n🔍 Testing Startup Signup...")
        print(f"📍 URL: {url}")
        
        try:
            # Prepare form data
            form_data = {key: str(value) for key, value in startup_data.items()}
            
            response = requests.post(url, data=form_data, timeout=10)
            print(f"📊 Status Code: {response.status_code}")
            
            success = response.status_code == 200
            
            if success:
                self.log_result("Startup Signup", True)
                try:
                    json_response = response.json()
                    if json_response.get('token'):
                        return json_response.get('user', {})
                    return None
                except:
                    return None
            else:
                error_details = f"Expected 200, got {response.status_code}"
                try:
                    if response.text:
                        error_details += f" - Response: {response.text[:200]}"
                except:
                    pass
                self.log_result("Startup Signup", False, error_details)
                return None
        
        except Exception as e:
            self.log_result("Startup Signup", False, f"Exception: {str(e)}")
            return None

    def test_researcher_signup(self):
        """Test researcher signup"""
        researcher_data = self.generate_test_user_data("researcher")
        success, response = self.run_test(
            "Researcher Signup",
            "POST",
            "auth/signup/researcher",
            200,
            data=researcher_data
        )
        
        if success and response.get('token'):
            return response.get('user', {})
        return None

    def test_mentor_signup(self):
        """Test mentor signup"""
        mentor_data = self.generate_test_user_data("mentor")
        success, response = self.run_test(
            "Mentor Signup",
            "POST",
            "auth/signup/mentor",
            200,
            data=mentor_data
        )
        
        if success and response.get('token'):
            return response.get('user', {})
        return None

    def test_login(self, email, password):
        """Test login functionality"""
        login_data = {
            "email": email,
            "password": password
        }
        
        success, response = self.run_test(
            "User Login",
            "POST",
            "auth/login",
            200,
            data=login_data
        )
        
        if success and response.get('token'):
            self.token = response['token']
            return response.get('user', {})
        return None

    def test_duplicate_signup(self, user_type, existing_email):
        """Test duplicate email signup (should fail)"""
        user_data = self.generate_test_user_data(user_type)
        user_data['email'] = existing_email  # Use existing email
        
        success, response = self.run_test(
            f"Duplicate {user_type.capitalize()} Signup (Should Fail)",
            "POST",
            f"auth/signup/{user_type}",
            400,  # Should return 400 for duplicate email
            data=user_data
        )
        return success

    def test_invalid_login(self):
        """Test login with invalid credentials"""
        invalid_data = {
            "email": "nonexistent@test.com",
            "password": "wrongpassword"
        }
        
        success, response = self.run_test(
            "Invalid Login (Should Fail)",
            "POST",
            "auth/login",
            401,  # Should return 401 for invalid credentials
            data=invalid_data
        )
        return success

    def print_summary(self):
        """Print test summary"""
        print(f"\n{'='*60}")
        print(f"🎯 CONNECT AT API TEST SUMMARY")
        print(f"{'='*60}")
        print(f"📊 Tests Executed: {self.tests_run}")
        print(f"✅ Tests Passed: {self.tests_passed}")
        print(f"❌ Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"📈 Success Rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        if self.test_user_emails:
            print(f"\n📧 Test emails created: {len(self.test_user_emails)}")
            for email in self.test_user_emails:
                print(f"   - {email}")
        
        # Show failed tests
        failed_tests = [result for result in self.test_results if not result['success']]
        if failed_tests:
            print(f"\n❌ Failed Tests:")
            for test in failed_tests:
                print(f"   - {test['test']}: {test['details']}")
        
        print(f"\n{'='*60}")
        return self.tests_passed == self.tests_run

def main():
    """Main test execution"""
    print("🚀 Starting Connect At API Testing...")
    print("🌐 Testing against: https://hub-nexus-2.preview.emergentagent.com/api")
    
    tester = ConnectAtAPITester()
    
    # Test API health first
    if not tester.test_api_health():
        print("❌ API is not responding. Cannot continue testing.")
        return 1
    
    # Test user registrations
    print("\n📝 TESTING USER REGISTRATIONS")
    print("-" * 40)
    
    # Test Investor signup and login
    investor_user = tester.test_investor_signup()
    if investor_user:
        investor_email = investor_user.get('email')
        # Test login with the created investor
        tester.test_login(investor_email, "TestPassword123!")
        # Test duplicate signup
        tester.test_duplicate_signup("investor", investor_email)
    
    # Test Startup signup
    startup_user = tester.test_startup_signup()
    if startup_user:
        startup_email = startup_user.get('email')
        tester.test_duplicate_signup("startup", startup_email)
    
    # Test Researcher signup
    researcher_user = tester.test_researcher_signup()
    if researcher_user:
        researcher_email = researcher_user.get('email')
        tester.test_duplicate_signup("researcher", researcher_email)
    
    # Test Mentor signup
    mentor_user = tester.test_mentor_signup()
    if mentor_user:
        mentor_email = mentor_user.get('email')
        tester.test_duplicate_signup("mentor", mentor_email)
    
    # Test authentication edge cases
    print("\n🔐 TESTING AUTHENTICATION EDGE CASES")
    print("-" * 40)
    tester.test_invalid_login()
    
    # Print final summary
    all_passed = tester.print_summary()
    
    # Return appropriate exit code
    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(main())