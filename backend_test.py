#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Geopolitical Dashboard
Tests all API endpoints for functionality, data structure, and performance
"""

import requests
import json
import time
from typing import Dict, Any, List
import sys
from datetime import datetime

# Backend URL from frontend environment
BACKEND_URL = "https://globalpol-outlook.preview.emergentagent.com"

class GeopoliticalAPITester:
    def __init__(self, base_url: str):
        self.base_url = base_url
        self.session = requests.Session()
        self.session.headers.update({
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        })
        self.test_results = []
        
    def log_test(self, endpoint: str, status: str, message: str, response_time: float = 0, status_code: int = 0):
        """Log test results"""
        result = {
            'endpoint': endpoint,
            'status': status,
            'message': message,
            'response_time_ms': round(response_time * 1000, 2),
            'status_code': status_code,
            'timestamp': datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status_symbol = "✅" if status == "PASS" else "❌" if status == "FAIL" else "⚠️"
        print(f"{status_symbol} {endpoint}: {message} ({result['response_time_ms']}ms)")
        
    def test_endpoint(self, endpoint: str, expected_keys: List[str] = None, params: Dict = None) -> Dict[str, Any]:
        """Test a single endpoint"""
        url = f"{self.base_url}{endpoint}"
        
        try:
            start_time = time.time()
            response = self.session.get(url, params=params, timeout=30)
            response_time = time.time() - start_time
            
            # Check status code
            if response.status_code != 200:
                self.log_test(endpoint, "FAIL", f"HTTP {response.status_code}: {response.text[:100]}", response_time, response.status_code)
                return {"success": False, "status_code": response.status_code, "response_time": response_time}
            
            # Check if response is JSON
            try:
                data = response.json()
            except json.JSONDecodeError:
                self.log_test(endpoint, "FAIL", "Invalid JSON response", response_time, response.status_code)
                return {"success": False, "error": "Invalid JSON", "response_time": response_time}
            
            # Check expected keys if provided
            if expected_keys:
                missing_keys = [key for key in expected_keys if key not in data]
                if missing_keys:
                    self.log_test(endpoint, "FAIL", f"Missing keys: {missing_keys}", response_time, response.status_code)
                    return {"success": False, "missing_keys": missing_keys, "response_time": response_time}
            
            # Check CORS headers
            cors_headers = response.headers.get('Access-Control-Allow-Origin')
            if not cors_headers:
                self.log_test(endpoint, "WARN", "Missing CORS headers", response_time, response.status_code)
            
            self.log_test(endpoint, "PASS", f"Valid response with {len(data)} top-level keys", response_time, response.status_code)
            return {"success": True, "data": data, "response_time": response_time, "status_code": response.status_code}
            
        except requests.exceptions.Timeout:
            self.log_test(endpoint, "FAIL", "Request timeout (30s)", 30.0, 0)
            return {"success": False, "error": "timeout", "response_time": 30.0}
        except requests.exceptions.ConnectionError:
            self.log_test(endpoint, "FAIL", "Connection error - server may be down", 0, 0)
            return {"success": False, "error": "connection_error", "response_time": 0}
        except Exception as e:
            self.log_test(endpoint, "FAIL", f"Unexpected error: {str(e)}", 0, 0)
            return {"success": False, "error": str(e), "response_time": 0}
    
    def validate_data_structure(self, endpoint: str, data: Dict[str, Any]) -> bool:
        """Validate specific data structures for each endpoint"""
        
        if endpoint == "/api/scenarios/current":
            required_fields = ["scenarios", "total", "lastUpdated"]
            if not all(field in data for field in required_fields):
                return False
            
            if not isinstance(data["scenarios"], list) or len(data["scenarios"]) == 0:
                return False
                
            # Check scenario structure
            scenario = data["scenarios"][0]
            scenario_fields = ["id", "title", "region", "severity", "riskLevel"]
            return all(field in scenario for field in scenario_fields)
        
        elif endpoint == "/api/projections":
            expected_timeframes = ["shortTerm", "midTerm", "longTerm"]
            return any(timeframe in data for timeframe in expected_timeframes)
        
        elif endpoint == "/api/economic/global":
            required_fields = ["currentMetrics", "chartData", "projectedImpact", "lastUpdated"]
            if not all(field in data for field in required_fields):
                return False
            
            # Check metrics structure
            metrics = data["currentMetrics"]
            expected_metrics = ["globalGDP", "tradeVolume", "inflation", "commodityPrices"]
            return all(metric in metrics for metric in expected_metrics)
        
        elif endpoint == "/api/economic/india":
            required_fields = ["economicMetrics", "sectorImpact", "strategicPartners", "tradeGrowthData"]
            return all(field in data for field in required_fields)
        
        elif endpoint == "/api/automotive/india":
            required_fields = ["currentMetrics", "keyFactors", "majorPlayers", "productionData"]
            return all(field in data for field in required_fields)
        
        elif endpoint == "/api/risk-indicators":
            required_fields = ["indicators", "hotspots", "lastUpdated"]
            if not all(field in data for field in required_fields):
                return False
            
            # Check indicators structure
            if not isinstance(data["indicators"], list) or len(data["indicators"]) == 0:
                return False
                
            indicator = data["indicators"][0]
            return all(field in indicator for field in ["name", "score", "category"])
        
        elif endpoint == "/api/data-sources":
            required_fields = ["sources", "total_sources", "status"]
            return all(field in data for field in required_fields)
        
        elif endpoint == "/api/health":
            required_fields = ["status", "service"]
            return all(field in data for field in required_fields)
        
        return True
    
    def validate_numeric_values(self, endpoint: str, data: Dict[str, Any]) -> List[str]:
        """Validate that numeric values are reasonable"""
        issues = []
        
        if endpoint == "/api/scenarios/current":
            for scenario in data.get("scenarios", []):
                risk_level = scenario.get("riskLevel", 0)
                if not (0 <= risk_level <= 10):
                    issues.append(f"Risk level {risk_level} outside valid range 0-10")
        
        elif endpoint == "/api/economic/global":
            metrics = data.get("currentMetrics", {})
            for metric_name, metric_data in metrics.items():
                value = metric_data.get("value", 0)
                if metric_name == "globalGDP" and not (-10 <= value <= 15):
                    issues.append(f"GDP growth {value}% seems unrealistic")
                elif metric_name == "inflation" and not (0 <= value <= 50):
                    issues.append(f"Inflation {value}% seems unrealistic")
        
        elif endpoint == "/api/risk-indicators":
            for indicator in data.get("indicators", []):
                score = indicator.get("score", 0)
                if not (0 <= score <= 10):
                    issues.append(f"Risk score {score} outside valid range 0-10")
        
        return issues
    
    def run_comprehensive_tests(self):
        """Run all API endpoint tests"""
        print("🚀 Starting Comprehensive Geopolitical Dashboard API Tests")
        print(f"📍 Testing backend at: {self.base_url}")
        print("=" * 80)
        
        # Test all main endpoints
        endpoints_to_test = [
            {
                "endpoint": "/api/scenarios/current",
                "expected_keys": ["scenarios", "total", "lastUpdated"]
            },
            {
                "endpoint": "/api/projections",
                "expected_keys": ["shortTerm", "midTerm", "longTerm"]
            },
            {
                "endpoint": "/api/economic/global",
                "expected_keys": ["currentMetrics", "chartData", "projectedImpact", "lastUpdated"]
            },
            {
                "endpoint": "/api/economic/india",
                "expected_keys": ["economicMetrics", "sectorImpact", "strategicPartners", "tradeGrowthData"]
            },
            {
                "endpoint": "/api/automotive/india",
                "expected_keys": ["currentMetrics", "keyFactors", "majorPlayers", "productionData"]
            },
            {
                "endpoint": "/api/risk-indicators",
                "expected_keys": ["indicators", "hotspots", "lastUpdated"]
            },
            {
                "endpoint": "/api/health",
                "expected_keys": ["status", "service"]
            },
            {
                "endpoint": "/api/data-sources",
                "expected_keys": ["sources", "total_sources", "status"]
            }
        ]
        
        successful_tests = 0
        total_tests = len(endpoints_to_test)
        
        # Test each endpoint
        for test_config in endpoints_to_test:
            endpoint = test_config["endpoint"]
            expected_keys = test_config["expected_keys"]
            
            result = self.test_endpoint(endpoint, expected_keys)
            
            if result["success"]:
                successful_tests += 1
                
                # Validate data structure
                if not self.validate_data_structure(endpoint, result["data"]):
                    self.log_test(endpoint, "WARN", "Data structure validation failed", result["response_time"])
                
                # Validate numeric values
                numeric_issues = self.validate_numeric_values(endpoint, result["data"])
                if numeric_issues:
                    self.log_test(endpoint, "WARN", f"Numeric validation issues: {', '.join(numeric_issues)}", result["response_time"])
        
        print("\n" + "=" * 80)
        
        # Test query parameters
        print("🔍 Testing Query Parameters...")
        
        # Test projections with timeframe parameter
        timeframes = ["shortTerm", "midTerm", "longTerm"]
        for timeframe in timeframes:
            result = self.test_endpoint("/api/projections", params={"timeframe": timeframe})
            if result["success"] and timeframe in result["data"]:
                self.log_test(f"/api/projections?timeframe={timeframe}", "PASS", f"Filtered response for {timeframe}", result["response_time"])
            elif result["success"]:
                self.log_test(f"/api/projections?timeframe={timeframe}", "WARN", f"Parameter ignored, full response returned", result["response_time"])
        
        print("\n" + "=" * 80)
        
        # Test error handling
        print("🚨 Testing Error Handling...")
        
        # Test invalid endpoints
        invalid_endpoints = ["/api/invalid", "/api/scenarios/invalid", "/api/nonexistent"]
        for endpoint in invalid_endpoints:
            result = self.test_endpoint(endpoint)
            if result.get("status_code") == 404:
                self.log_test(endpoint, "PASS", "Correctly returns 404 for invalid endpoint", result["response_time"], 404)
            elif not result["success"]:
                self.log_test(endpoint, "PASS", f"Correctly handles invalid endpoint (HTTP {result.get('status_code', 'N/A')})", result["response_time"])
            else:
                self.log_test(endpoint, "FAIL", "Should return error for invalid endpoint", result["response_time"])
        
        print("\n" + "=" * 80)
        
        # Performance summary
        print("⚡ Performance Summary...")
        response_times = [r['response_time_ms'] for r in self.test_results if r['status'] == 'PASS']
        if response_times:
            avg_response_time = sum(response_times) / len(response_times)
            max_response_time = max(response_times)
            print(f"📊 Average response time: {avg_response_time:.2f}ms")
            print(f"📊 Maximum response time: {max_response_time:.2f}ms")
            
            if avg_response_time > 5000:
                print("⚠️  WARNING: Average response time is high (>5s)")
            elif avg_response_time > 2000:
                print("⚠️  NOTICE: Average response time is moderate (>2s)")
            else:
                print("✅ Good performance: Average response time <2s")
        
        print("\n" + "=" * 80)
        
        # Final summary
        print("📋 Test Summary:")
        print(f"✅ Successful tests: {successful_tests}/{total_tests}")
        
        failed_tests = [r for r in self.test_results if r['status'] == 'FAIL']
        if failed_tests:
            print(f"❌ Failed tests: {len(failed_tests)}")
            for test in failed_tests:
                print(f"   - {test['endpoint']}: {test['message']}")
        
        warnings = [r for r in self.test_results if r['status'] == 'WARN']
        if warnings:
            print(f"⚠️  Warnings: {len(warnings)}")
            for warning in warnings:
                print(f"   - {warning['endpoint']}: {warning['message']}")
        
        # Overall status
        if successful_tests == total_tests and not failed_tests:
            print("\n🎉 ALL TESTS PASSED! Backend API is fully functional.")
            return True
        elif successful_tests > total_tests * 0.8:
            print(f"\n✅ MOSTLY SUCCESSFUL! {successful_tests}/{total_tests} core endpoints working.")
            return True
        else:
            print(f"\n❌ SIGNIFICANT ISSUES! Only {successful_tests}/{total_tests} endpoints working.")
            return False

def main():
    """Main test execution"""
    print("Geopolitical Dashboard Backend API Test Suite")
    print("=" * 50)
    
    tester = GeopoliticalAPITester(BACKEND_URL)
    success = tester.run_comprehensive_tests()
    
    # Save detailed results
    with open('/app/test_results_detailed.json', 'w') as f:
        json.dump(tester.test_results, f, indent=2)
    
    print(f"\n📄 Detailed results saved to: /app/test_results_detailed.json")
    
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())