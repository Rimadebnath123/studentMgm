import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../models/student.dart';
import '../theme/theme.dart';

class StudentFormPage extends StatefulWidget {
  final Student? student; // If provided, we are editing; if null, we are creating
  const StudentFormPage({Key? key, this.student}) : super(key: key);

  @override
  _StudentFormPageState createState() => _StudentFormPageState();
}

class _StudentFormPageState extends State<StudentFormPage> {
  final _formKey = GlobalKey<FormState>();
  final ApiService _apiService = ApiService();
  bool _isSubmitting = false;

  // Form Fields
  late String _name;
  late String _email;
  late String _phone;
  late int _age;
  late String _course;

  @override
  void initState() {
    super.initState();
    // Prefill form if editing
    _name = widget.student?.name ?? '';
    _email = widget.student?.email ?? '';
    _phone = widget.student?.phone ?? '';
    _age = widget.student?.age ?? 18;
    _course = widget.student?.course ?? '';
  }

  Future<void> _submitForm() async {
    if (!_formKey.currentState!.validate()) return;

    _formKey.currentState!.save();

    setState(() {
      _isSubmitting = true;
    });

    final payload = Student(
      id: widget.student?.id ?? '',
      name: _name,
      email: _email,
      phone: _phone,
      age: _age,
      course: _course,
    );

    Map<String, dynamic> result;
    if (widget.student != null) {
      // Update Mode
      result = await _apiService.updateStudent(widget.student!.id, payload);
    } else {
      // Create Mode
      result = await _apiService.createStudent(payload);
    }

    setState(() {
      _isSubmitting = false;
    });

    if (result['success'] == true) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(result['message']),
          backgroundColor: AppTheme.accentTeal,
        ),
      );
      Navigator.pop(context, true); // Pop back and notify list to refresh
    } else {
      showDialog(
        context: context,
        builder: (context) => AlertDialog(
          title: const Text('Error Occurred'),
          content: Text(result['message']),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text('OK'),
            ),
          ],
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final isEdit = widget.student != null;

    return Scaffold(
      appBar: AppBar(
        title: Text(isEdit ? 'Edit Student Details' : 'Student Registration'),
      ),
      body: _isSubmitting
          ? const Center(child: CircularProgressIndicator())
          : SingleChildScrollView(
              padding: const EdgeInsets.all(16.0),
              child: Form(
                key: _formKey,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    // Heading Text
                    Text(
                      isEdit ? 'Modify Profile' : 'Register Student',
                      style: Theme.of(context).textTheme.headlineMedium,
                    ),
                    Text(
                      isEdit
                          ? 'Modify student profile in the directory.'
                          : 'Register a new profile in the directory.',
                      style: const TextStyle(color: AppTheme.textMuted),
                    ),
                    const SizedBox(height: 32),

                    // Full Name
                    TextFormField(
                      initialValue: _name,
                      textCapitalization: TextCapitalization.words,
                      decoration: const InputDecoration(
                        labelText: 'Full Name',
                        hintText: 'Enter student name',
                        prefixIcon: Icon(Icons.person_outline),
                      ),
                      validator: (value) {
                        if (value == null || value.trim().isEmpty) {
                          return 'Full name is required';
                        }
                        if (value.trim().length < 2) {
                          return 'Name must be at least 2 characters long';
                        }
                        if (value.trim().length > 50) {
                          return 'Name cannot exceed 50 characters';
                        }
                        return null;
                      },
                      onSaved: (value) => _name = value!.trim(),
                    ),
                    const SizedBox(height: 20),

                    // Email Address
                    TextFormField(
                      initialValue: _email,
                      keyboardType: TextInputType.emailAddress,
                      autocorrect: false,
                      decoration: const InputDecoration(
                        labelText: 'Email Address',
                        hintText: 'student@example.com',
                        prefixIcon: Icon(Icons.email_outlined),
                      ),
                      validator: (value) {
                        if (value == null || value.trim().isEmpty) {
                          return 'Email is required';
                        }
                        final emailRegex = RegExp(
                            r'^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$');
                        if (!emailRegex.hasMatch(value.trim())) {
                          return 'Please provide a valid email address';
                        }
                        return null;
                      },
                      onSaved: (value) => _email = value!.trim().toLowerCase(),
                    ),
                    const SizedBox(height: 20),

                    // Phone Number
                    TextFormField(
                      initialValue: _phone,
                      keyboardType: TextInputType.phone,
                      decoration: const InputDecoration(
                        labelText: 'Phone Number',
                        hintText: 'e.g. 7869650987',
                        prefixIcon: Icon(Icons.phone_outlined),
                      ),
                      validator: (value) {
                        if (value == null || value.trim().isEmpty) {
                          return 'Phone number is required';
                        }
                        final phoneRegex = RegExp(r'^[+]?[0-9]{8,15}$');
                        if (!phoneRegex.hasMatch(value.trim())) {
                          return 'Phone must be between 8 and 15 digits (optionally starting with +)';
                        }
                        return null;
                      },
                      onSaved: (value) => _phone = value!.trim(),
                    ),
                    const SizedBox(height: 20),

                    // Age and Course Row
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Age
                        Expanded(
                          flex: 1,
                          child: TextFormField(
                            initialValue: _age.toString(),
                            keyboardType: TextInputType.number,
                            decoration: const InputDecoration(
                              labelText: 'Age',
                              hintText: 'Age',
                              prefixIcon: Icon(Icons.calendar_today_outlined),
                            ),
                            validator: (value) {
                              if (value == null || value.trim().isEmpty) {
                                return 'Required';
                              }
                              final ageVal = int.tryParse(value.trim());
                              if (ageVal == null) {
                                return 'Invalid';
                              }
                              if (ageVal < 5 || ageVal > 120) {
                                return '5 - 120';
                              }
                              return null;
                            },
                            onSaved: (value) => _age = int.parse(value!.trim()),
                          ),
                        ),
                        const SizedBox(width: 16),
                        // Course Major
                        Expanded(
                          flex: 2,
                          child: TextFormField(
                            initialValue: _course,
                            textCapitalization: TextCapitalization.characters,
                            decoration: const InputDecoration(
                              labelText: 'Course Major',
                              hintText: 'e.g. CSE',
                              prefixIcon: Icon(Icons.school_outlined),
                            ),
                            validator: (value) {
                              if (value == null || value.trim().isEmpty) {
                                return 'Course Major is required';
                              }
                              if (value.trim().length < 2) {
                                return 'At least 2 characters';
                              }
                              return null;
                            },
                            onSaved: (value) => _course = value!.trim().toUpperCase(),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 36),

                    // Submit Button
                    ElevatedButton(
                      onPressed: _submitForm,
                      child: Text(isEdit ? 'Save Changes' : 'Register Student'),
                    ),
                  ],
                ),
              ),
            ),
    );
  }
}
