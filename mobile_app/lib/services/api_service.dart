import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/student.dart';

class ApiService {
  static const String baseUrl = 'https://edupulse-mgmt.duckdns.org/api/students';

  // Fetch all students (with optional search query)
  Future<List<Student>> getStudents({String search = ''}) async {
    try {
      final url = Uri.parse('$baseUrl?search=$search&limit=100');
      final response = await http.get(url);

      if (response.statusCode == 200) {
        final Map<String, dynamic> data = json.decode(response.body);
        final List<dynamic> studentsJson = data['students'] ?? [];
        return studentsJson.map((json) => Student.fromJson(json)).toList();
      } else {
        throw Exception('Failed to load students. Status code: ${response.statusCode}');
      }
    } catch (e) {
      throw Exception('Failed to connect to backend: $e');
    }
  }

  // Fetch single student details by ID
  Future<Student> getStudentById(String id) async {
    try {
      final url = Uri.parse('$baseUrl/$id');
      final response = await http.get(url);

      if (response.statusCode == 200) {
        final Map<String, dynamic> data = json.decode(response.body);
        return Student.fromJson(data['student']);
      } else {
        throw Exception('Failed to load student details. Status: ${response.statusCode}');
      }
    } catch (e) {
      throw Exception('Failed to fetch student details: $e');
    }
  }

  // Create a new student profile
  Future<Map<String, dynamic>> createStudent(Student student) async {
    try {
      final url = Uri.parse(baseUrl);
      final response = await http.post(
        url,
        headers: {'Content-Type': 'application/json'},
        body: json.encode(student.toJson()),
      );

      final Map<String, dynamic> responseData = json.decode(response.body);
      if (response.statusCode == 201) {
        return {'success': true, 'message': responseData['message'] ?? 'Created'};
      } else {
        return {'success': false, 'message': responseData['message'] ?? 'Failed to create student'};
      }
    } catch (e) {
      return {'success': false, 'message': 'Network Error: $e'};
    }
  }

  // Update an existing student profile
  Future<Map<String, dynamic>> updateStudent(String id, Student student) async {
    try {
      final url = Uri.parse('$baseUrl/$id');
      final response = await http.put(
        url,
        headers: {'Content-Type': 'application/json'},
        body: json.encode(student.toJson()),
      );

      final Map<String, dynamic> responseData = json.decode(response.body);
      if (response.statusCode == 200) {
        return {'success': true, 'message': responseData['message'] ?? 'Updated'};
      } else {
        return {'success': false, 'message': responseData['message'] ?? 'Failed to update student'};
      }
    } catch (e) {
      return {'success': false, 'message': 'Network Error: $e'};
    }
  }

  // Delete a student profile
  Future<bool> deleteStudent(String id) async {
    try {
      final url = Uri.parse('$baseUrl/$id');
      final response = await http.delete(url);

      if (response.statusCode == 200) {
        return true;
      } else {
        return false;
      }
    } catch (e) {
      return false;
    }
  }
}
