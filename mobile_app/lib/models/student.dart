class Student {
  final String id;
  final String name;
  final String email;
  final String phone;
  final int age;
  final String course;

  Student({
    required this.id,
    required this.name,
    required this.email,
    required this.phone,
    required this.age,
    required this.course,
  });

  // Factory constructor to create a Student object from JSON map
  factory Student.fromJson(Map<String, dynamic> json) {
    return Student(
      id: json['_id'] ?? '',
      name: json['name'] ?? '',
      email: json['email'] ?? '',
      phone: json['phone'] ?? '',
      age: json['age'] is int ? json['age'] : int.tryParse(json['age']?.toString() ?? '') ?? 0,
      course: json['course'] ?? '',
    );
  }

  // Convert a Student object to a Map for JSON serialization
  Map<String, dynamic> toJson() {
    return {
      'name': name,
      'email': email,
      'phone': phone,
      'age': age,
      'course': course,
    };
  }
}
