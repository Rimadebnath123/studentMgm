import 'package:flutter/material.dart';
import '../services/api_service.dart';
import '../models/student.dart';
import '../theme/theme.dart';
import 'student_list_page.dart';
import 'student_form_page.dart';
import 'student_details_page.dart';

class DashboardPage extends StatefulWidget {
  const DashboardPage({Key? key}) : super(key: key);

  @override
  _DashboardPageState createState() => _DashboardPageState();
}

class _DashboardPageState extends State<DashboardPage> {
  final ApiService _apiService = ApiService();
  bool _isLoading = true;
  String? _errorMessage;
  List<Student> _students = [];

  // Metrics
  int _totalEnrollments = 0;
  int _totalCourses = 0;
  double _averageAge = 0.0;

  @override
  void initState() {
    super.initState();
    _fetchData();
  }

  Future<void> _fetchData() async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    try {
      final students = await _apiService.getStudents();
      setState(() {
        _students = students;
        _totalEnrollments = students.length;
        
        // Calculate distinct courses
        final courses = students.map((s) => s.course.toLowerCase().trim()).toSet();
        _totalCourses = courses.length;

        // Calculate average age
        if (students.isNotEmpty) {
          final totalAge = students.map((s) => s.age).reduce((a, b) => a + b);
          _averageAge = totalAge / students.length;
        } else {
          _averageAge = 0.0;
        }

        _isLoading = false;
      });
    } catch (e) {
      setState(() {
        _isLoading = false;
        _errorMessage = e.toString().replaceAll('Exception:', '');
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('EduPulse Dashboard'),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            onPressed: _fetchData,
          ),
        ],
      ),
      body: _isLoading
          ? const Center(child: CircularProgressIndicator())
          : _errorMessage != null
              ? Center(
                  child: Padding(
                    padding: const EdgeInsets.all(24.0),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(Icons.error_outline, size: 64, color: Colors.redAccent),
                        const SizedBox(height: 16),
                        Text(
                          'Error loading dashboard data:\n$_errorMessage',
                          textAlign: TextAlign.center,
                          style: const TextStyle(fontSize: 16),
                        ),
                        const SizedBox(height: 24),
                        ElevatedButton(
                          onPressed: _fetchData,
                          child: const Text('Retry Connection'),
                        ),
                      ],
                    ),
                  ),
                )
              : RefreshIndicator(
                  onRefresh: _fetchData,
                  child: SingleChildScrollView(
                    physics: const AlwaysScrollableScrollPhysics(),
                    child: Padding(
                      padding: const EdgeInsets.all(16.0),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          // Welcome Banner
                          _buildWelcomeBanner(),
                          const SizedBox(height: 24),

                          // Quick Metrics Row (Horizontal Scroll on small screens, GridView otherwise)
                          _buildMetricsGrid(),
                          const SizedBox(height: 24),

                          // Action Buttons Section
                          _buildActionButtons(),
                          const SizedBox(height: 28),

                          // Recent Enrollments Header
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(
                                'Recent Enrollments',
                                style: Theme.of(context).textTheme.titleLarge,
                              ),
                              TextButton(
                                onPressed: () {
                                  Navigator.push(
                                    context,
                                    MaterialPageRoute(builder: (context) => const StudentListPage()),
                                  ).then((_) => _fetchData());
                                },
                                child: const Text('View All'),
                              ),
                            ],
                          ),
                          const SizedBox(height: 8),

                          // Recent Enrollments List
                          _buildRecentList(),
                        ],
                      ),
                    ),
                  ),
                ),
    );
  }

  Widget _buildWelcomeBanner() {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          colors: [
            AppTheme.primaryIndigo,
            AppTheme.primaryIndigo.withOpacity(0.7),
          ],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'ACADEMIC OPERATIONS',
            style: TextStyle(
              color: Colors.white70,
              fontSize: 12,
              fontWeight: FontWeight.bold,
              letterSpacing: 1.2,
            ),
          ),
          const SizedBox(height: 8),
          const Text(
            'EduPulse Management Dashboard',
            style: TextStyle(
              color: Colors.white,
              fontSize: 22,
              fontWeight: FontWeight.bold,
            ),
          ),
          const SizedBox(height: 6),
          const Text(
            'Monitor admissions, track course distributions, and manage records in real-time.',
            style: TextStyle(
              color: Colors.white70,
              fontSize: 14,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMetricsGrid() {
    return GridView.count(
      crossAxisCount: 2,
      crossAxisSpacing: 16,
      mainAxisSpacing: 16,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      childAspectRatio: 1.3,
      children: [
        _buildMetricCard(
          title: 'Total Enrollments',
          value: '$_totalEnrollments',
          subText: 'Active Students',
          icon: Icons.people_outline,
          color: AppTheme.accentBlue,
        ),
        _buildMetricCard(
          title: 'Total Courses',
          value: '$_totalCourses',
          subText: 'Distinct Majors',
          icon: Icons.book_outlined,
          color: AppTheme.primaryIndigo,
        ),
        _buildMetricCard(
          title: 'Average Student Age',
          value: _averageAge.toStringAsFixed(1),
          subText: 'Years old',
          icon: Icons.calendar_today_outlined,
          color: AppTheme.accentTeal,
        ),
      ],
    );
  }

  Widget _buildMetricCard({
    required String title,
    required String value,
    required String subText,
    required IconData icon,
    required Color color,
  }) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Expanded(
                  child: Text(
                    title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      color: AppTheme.textMuted,
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
                Icon(icon, color: color, size: 20),
              ],
            ),
            const SizedBox(height: 8),
            Text(
              value,
              style: const TextStyle(
                color: AppTheme.textLight,
                fontSize: 24,
                fontWeight: FontWeight.bold,
              ),
            ),
            Text(
              subText,
              style: TextStyle(
                color: color.withOpacity(0.8),
                fontSize: 11,
                fontWeight: FontWeight.w500,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildActionButtons() {
    return Row(
      children: [
        Expanded(
          child: OutlinedButton.icon(
            icon: const Icon(Icons.list_alt),
            label: const Text('Manage Students'),
            style: OutlinedButton.styleFrom(
              padding: const EdgeInsets.symmetric(vertical: 16),
              side: const BorderSide(color: AppTheme.primaryIndigo),
              foregroundColor: AppTheme.textLight,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(8),
              ),
            ),
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (context) => const StudentListPage()),
              ).then((_) => _fetchData());
            },
          ),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: ElevatedButton.icon(
            icon: const Icon(Icons.person_add_alt_1),
            label: const Text('New Registration'),
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (context) => const StudentFormPage()),
              ).then((_) => _fetchData());
            },
          ),
        ),
      ],
    );
  }

  Widget _buildRecentList() {
    if (_students.isEmpty) {
      return const Card(
        child: Padding(
          padding: EdgeInsets.all(24.0),
          child: Center(
            child: Text(
              'No enrollments found. Register some students to get started!',
              textAlign: TextAlign.center,
              style: TextStyle(color: AppTheme.textMuted),
            ),
          ),
        ),
      );
    }

    // Get the last 3 students added (which are at the end of the array, or reverse sorting)
    final recentStudents = _students.reversed.take(3).toList();

    return ListView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: recentStudents.length,
      itemBuilder: (context, index) {
        final student = recentStudents[index];
        final initials = student.name.isNotEmpty
            ? student.name.trim().split(' ').map((e) => e[0]).take(2).join().toUpperCase()
            : '?';

        return Card(
          margin: const EdgeInsets.only(bottom: 12),
          child: ListTile(
            contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            leading: CircleAvatar(
              backgroundColor: AppTheme.primaryIndigo.withOpacity(0.2),
              foregroundColor: AppTheme.primaryIndigo,
              child: Text(initials),
            ),
            title: Text(
              student.name,
              style: const TextStyle(fontWeight: FontWeight.bold, color: AppTheme.textLight),
            ),
            subtitle: Text(
              '${student.course.toUpperCase()} • ${student.age} years old',
              style: const TextStyle(color: AppTheme.textMuted),
            ),
            trailing: const Icon(Icons.chevron_right, color: AppTheme.textMuted),
            onTap: () {
              Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (context) => StudentDetailsPage(studentId: student.id),
                ),
              ).then((_) => _fetchData());
            },
          ),
        );
      },
    );
  }
}
