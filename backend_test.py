#!/usr/bin/env python3
"""
Backend API Testing Script for GameZone Application
Tests all backend endpoints and functionality as requested.
"""

import requests
import json
import sys
from datetime import datetime
import time

# Backend URL from environment
BACKEND_URL = "https://ludozone-7.preview.emergentagent.com/api"

def test_api_health_check():
    """Test GET /api/ endpoint for basic connectivity"""
    print("🔍 Testing API Health Check (GET /api/)...")
    
    try:
        response = requests.get(f"{BACKEND_URL}/", timeout=10)
        
        print(f"   Status Code: {response.status_code}")
        print(f"   Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "Hello World":
                print("   ✅ Health check passed - correct response received")
                return True
            else:
                print(f"   ❌ Health check failed - expected 'Hello World', got: {data}")
                return False
        else:
            print(f"   ❌ Health check failed - expected status 200, got: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Health check failed - connection error: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"   ❌ Health check failed - invalid JSON response: {e}")
        return False

def test_cors_headers():
    """Test CORS headers configuration"""
    print("🔍 Testing CORS Headers...")
    
    try:
        # Test CORS with OPTIONS preflight request
        headers = {
            'Origin': 'https://example.com',
            'Access-Control-Request-Method': 'GET'
        }
        response = requests.options(f"{BACKEND_URL}/", headers=headers, timeout=10)
        
        cors_headers = {
            'Access-Control-Allow-Origin': response.headers.get('Access-Control-Allow-Origin'),
            'Access-Control-Allow-Methods': response.headers.get('Access-Control-Allow-Methods'),
            'Access-Control-Allow-Credentials': response.headers.get('Access-Control-Allow-Credentials')
        }
        
        print(f"   CORS Headers: {cors_headers}")
        
        if (cors_headers['Access-Control-Allow-Origin'] and 
            cors_headers['Access-Control-Allow-Methods'] and
            cors_headers['Access-Control-Allow-Credentials']):
            print("   ✅ CORS headers are properly configured")
            return True
        else:
            print("   ❌ CORS headers missing or not properly configured")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ CORS test failed - connection error: {e}")
        return False

def test_status_get_endpoint():
    """Test GET /api/status endpoint"""
    print("🔍 Testing Status GET Endpoint (GET /api/status)...")
    
    try:
        response = requests.get(f"{BACKEND_URL}/status", timeout=10)
        
        print(f"   Status Code: {response.status_code}")
        print(f"   Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                print(f"   ✅ Status GET endpoint working - returned {len(data)} status checks")
                return True
            else:
                print(f"   ❌ Status GET endpoint failed - expected list, got: {type(data)}")
                return False
        else:
            print(f"   ❌ Status GET endpoint failed - expected status 200, got: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Status GET endpoint failed - connection error: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"   ❌ Status GET endpoint failed - invalid JSON response: {e}")
        return False

def test_status_post_endpoint():
    """Test POST /api/status endpoint"""
    print("🔍 Testing Status POST Endpoint (POST /api/status)...")
    
    test_data = {
        "client_name": "GameZone_Test_Client"
    }
    
    try:
        response = requests.post(
            f"{BACKEND_URL}/status", 
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        print(f"   Status Code: {response.status_code}")
        print(f"   Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            if (data.get("client_name") == test_data["client_name"] and 
                "id" in data and "timestamp" in data):
                print("   ✅ Status POST endpoint working - created status check successfully")
                return True
            else:
                print(f"   ❌ Status POST endpoint failed - invalid response structure: {data}")
                return False
        else:
            print(f"   ❌ Status POST endpoint failed - expected status 200, got: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Status POST endpoint failed - connection error: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"   ❌ Status POST endpoint failed - invalid JSON response: {e}")
        return False

def test_mongodb_connection():
    """Test MongoDB connection by creating and retrieving a status check"""
    print("🔍 Testing MongoDB Connection (via status endpoints)...")
    
    # First create a status check
    test_data = {
        "client_name": f"MongoDB_Test_{int(time.time())}"
    }
    
    try:
        # Create a status check
        post_response = requests.post(
            f"{BACKEND_URL}/status", 
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        
        if post_response.status_code != 200:
            print(f"   ❌ MongoDB test failed - could not create status check: {post_response.status_code}")
            return False
        
        created_data = post_response.json()
        created_id = created_data.get("id")
        
        # Wait a moment for database write
        time.sleep(1)
        
        # Retrieve all status checks
        get_response = requests.get(f"{BACKEND_URL}/status", timeout=10)
        
        if get_response.status_code != 200:
            print(f"   ❌ MongoDB test failed - could not retrieve status checks: {get_response.status_code}")
            return False
        
        all_status_checks = get_response.json()
        
        # Check if our created status check exists
        found_status = None
        for status in all_status_checks:
            if status.get("id") == created_id:
                found_status = status
                break
        
        if found_status:
            print(f"   ✅ MongoDB connection working - successfully stored and retrieved data")
            print(f"   Created status check: {found_status}")
            return True
        else:
            print(f"   ❌ MongoDB test failed - created status check not found in database")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ MongoDB test failed - connection error: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"   ❌ MongoDB test failed - invalid JSON response: {e}")
        return False

def run_all_tests():
    """Run all backend tests and return results"""
    print("=" * 60)
    print("🚀 Starting Backend API Tests for GameZone")
    print("=" * 60)
    print(f"Backend URL: {BACKEND_URL}")
    print()
    
    test_results = {}
    
    # Test 1: API Health Check
    test_results['health_check'] = test_api_health_check()
    print()
    
    # Test 2: CORS Headers
    test_results['cors_headers'] = test_cors_headers()
    print()
    
    # Test 3: Status GET Endpoint
    test_results['status_get'] = test_status_get_endpoint()
    print()
    
    # Test 4: Status POST Endpoint
    test_results['status_post'] = test_status_post_endpoint()
    print()
    
    # Test 5: MongoDB Connection
    test_results['mongodb_connection'] = test_mongodb_connection()
    print()
    
    # Summary
    print("=" * 60)
    print("📊 TEST RESULTS SUMMARY")
    print("=" * 60)
    
    passed_tests = 0
    total_tests = len(test_results)
    
    for test_name, result in test_results.items():
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
        if result:
            passed_tests += 1
    
    print()
    print(f"Overall Result: {passed_tests}/{total_tests} tests passed")
    
    if passed_tests == total_tests:
        print("🎉 All backend tests PASSED! Backend is working correctly.")
        return True
    else:
        print("⚠️  Some backend tests FAILED. Please check the issues above.")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)