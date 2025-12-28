import React, { useState } from 'react';
import {
  FaDatabase, FaShieldAlt, FaUserShield, FaChalkboardTeacher,
  FaGraduationCap, FaCogs, FaProjectDiagram, FaLayerGroup,
  FaArrowRight, FaCode, FaServer, FaCheckCircle,
  FaFileAlt, FaKey, FaChartLine, FaDoorOpen, FaUserPlus,
  FaLink, FaCloudUploadAlt, FaCertificate, FaNetworkWired,
  FaMobileAlt, FaInfinity, FaHdd, FaLock, FaExclamationTriangle,
  FaCogs as FaSystemCogs, FaSearchPlus, FaDesktop, FaSyncAlt,
  FaArrowDown, FaBell, FaEnvelope, FaCheck, FaUserCheck,
  FaClipboardCheck, FaTimes, FaCheckDouble
} from 'react-icons/fa';

const App = () => {
  const [activeTab, setActiveTab] = useState('lifecycle');
  const [activeStep, setActiveStep] = useState(0);

  // Comprehensive System Lifecycle
  const systemCycle = [
    {
      role: "SUPER ADMIN",
      stage: "System Genesis",
      platform: "CMS / WEB",
      icon: <FaKey />,
      color: "from-red-600 to-red-400",
      why: "Security starts at the root. Provisioning ensures institutional data isolation.",
      details: [
        "Initial Database Migration & Seed (PostgreSQL)",
        "Creation of Institutional Root Admin",
        "Global Config (Grading Scales, Session Timeouts)"
      ]
    },
    {
      role: "ADMIN",
      stage: "Infrastructure Setup",
      platform: "CMS / WEB",
      icon: <FaUserPlus />,
      color: "from-blue-600 to-blue-400",
      why: "Standardizing entities prevents data fragmentation across departments.",
      details: [
        "Teacher Onboarding (HR Profile + Credentials)",
        "Subject Catalog Definition (Credits/Codes)",
        "Department-wise Resource Allocation"
      ]
    },
    {
      role: "ADMIN",
      stage: "Academic Mapping",
      platform: "CMS / WEB",
      icon: <FaLink />,
      color: "from-indigo-600 to-indigo-400",
      why: "Linking ensures ACID compliance and prevents orphaned academic records.",
      details: [
        "Defining Active Semester (No Date Overlaps)",
        "Mapping: [Subject] + [Teacher] + [Semester]",
        "Student Batch Enrollment per Semester"
      ]
    },
    {
      role: "TEACHER",
      stage: "Operational Phase",
      platform: "CMS / MOBILE",
      icon: <FaCloudUploadAlt />,
      color: "from-emerald-600 to-emerald-400",
      why: "Real-time entry reduces end-of-term bottlenecks and manual errors.",
      details: [
        "Secure Dashboard Access to Assigned Subjects",
        "Real-time Marks Entry (Within Range Validations)",
        "Final Result Lockdown & Submission to Admin"
      ]
    },
    {
      role: "STUDENT",
      stage: "Performance Consumer",
      platform: "MOBILE / WEB",
      icon: <FaChartLine />,
      color: "from-orange-600 to-orange-400",
      why: "Transparency in data improves student engagement and performance.",
      details: [
        "Authentication & Personal Dashboard Entry",
        "GPA Visualization & Subject Breakdown",
        "Transcript Generation & Progress Tracking"
      ]
    }
  ];

  // Complete System Flow with Detailed Steps
  const systemFlow = [
    {
      id: 1,
      stage: "System Initialization",
      role: "SUPER ADMIN",
      icon: <FaKey />,
      color: "from-pink-600 to-pink-400",
      bgColor: "bg-pink-500/10",
      borderColor: "border-pink-500/30",
      steps: [
        { task: "Super Admin Login", platform: "Web CMS" },
        { task: "Academic Configuration", platform: "Web CMS" },
        { task: "Global Settings Setup", platform: "Backend API" }
      ]
    },
    {
      id: 2,
      stage: "Subject Catalog Management",
      role: "ADMIN",
      icon: <FaFileAlt />,
      color: "from-purple-600 to-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30",
      steps: [
        { task: "Subject Catalog Management", platform: "Web CMS" },
        { task: "Create Subjects", platform: "Web CMS" },
        { task: "Define Subject Details (Code, Credits, Type)", platform: "Web CMS" },
        { task: "Subject Validation (Unique Code Check)", platform: "Backend API" },
        { task: "Add to Subject Catalog", platform: "Database" }
      ]
    },
    {
      id: 3,
      stage: "Teacher Onboarding",
      role: "ADMIN",
      icon: <FaChalkboardTeacher />,
      color: "from-red-600 to-red-400",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/30",
      steps: [
        { task: "Teacher Management Portal", platform: "Web CMS" },
        { task: "Create Teacher Profiles", platform: "Web CMS" },
        { task: "Assign Department/Specialization", platform: "Backend API" },
        { task: "Generate Login Credentials", platform: "Backend API" }
      ]
    },
    {
      id: 4,
      stage: "Semester Configuration",
      role: "ADMIN",
      icon: <FaCogs />,
      color: "from-blue-600 to-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      steps: [
        { task: "Semester Configuration Panel", platform: "Web CMS" },
        { task: "Define Semester Dates (Start/End)", platform: "Web CMS" },
        { task: "Semester Validation (No Date Overlaps)", platform: "Backend API" },
        { task: "Create Semester", platform: "Database" }
      ]
    },
    {
      id: 5,
      stage: "Subject-Teacher-Semester Mapping",
      role: "ADMIN",
      icon: <FaLink />,
      color: "from-indigo-600 to-indigo-400",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-500/30",
      steps: [
        { task: "Subject-Teacher Mapping Interface", platform: "Web CMS" },
        { task: "Assign Teachers to Subjects", platform: "Web CMS" },
        { task: "Link Subjects to Semester", platform: "Backend API" },
        { task: "Push Notification to Teachers", platform: "Mobile App" }
      ]
    },
    {
      id: 6,
      stage: "Student Registration",
      role: "STUDENT + ADMIN",
      icon: <FaUserPlus />,
      color: "from-cyan-600 to-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30",
      steps: [
        { task: "Student Registration System", platform: "Web/Mobile" },
        { task: "Student Self-Registration Form", platform: "Web/Mobile" },
        { task: "Admin Verification", platform: "Web CMS" },
        { task: "Approval/Rejection Decision", platform: "Backend API" },
        { task: "Enable Student Login (if Approved)", platform: "Backend API" },
        { task: "Push Notification to Student", platform: "Mobile App" }
      ]
    },
    {
      id: 7,
      stage: "Student Enrollment",
      role: "STUDENT",
      icon: <FaGraduationCap />,
      color: "from-teal-600 to-teal-400",
      bgColor: "bg-teal-500/10",
      borderColor: "border-teal-500/30",
      steps: [
        { task: "Student Semester Enrollment", platform: "Mobile/Web" },
        { task: "Subject Registration (Select Subjects)", platform: "Mobile/Web" },
        { task: "Confirm Enrollment", platform: "Backend API" },
        { task: "Enrollment Confirmation Push Notification", platform: "Mobile App" }
      ]
    },
    {
      id: 8,
      stage: "Result Management",
      role: "TEACHER",
      icon: <FaCloudUploadAlt />,
      color: "from-emerald-600 to-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
      steps: [
        { task: "Teacher Result Management Dashboard", platform: "Web CMS/Mobile" },
        { task: "Enter Subject Marks (0-100 Validation)", platform: "Web CMS" },
        { task: "Submit Final Marks", platform: "Backend API" },
        { task: "Result Processing & Grade Calculation", platform: "Backend API" }
      ]
    },
    {
      id: 9,
      stage: "Result Publishing",
      role: "ADMIN",
      icon: <FaBell />,
      color: "from-yellow-600 to-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
      steps: [
        { task: "Admin Reviews Results", platform: "Web CMS" },
        { task: "Publish Results to Students", platform: "Backend API" },
        { task: "Push Notification to All Students", platform: "Mobile App" },
        { task: "Students Can Now View Results", platform: "Mobile/Web" }
      ]
    },
    {
      id: 10,
      stage: "Student Performance Analytics",
      role: "STUDENT",
      icon: <FaChartLine />,
      color: "from-orange-600 to-orange-400",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30",
      steps: [
        { task: "Student Result Dashboard", platform: "Mobile/Web" },
        { task: "Subject-wise Performance View", platform: "Mobile/Web" },
        { task: "Semester GPA Calculation", platform: "Backend API" },
        { task: "Cumulative Performance Analytics (CGPA)", platform: "Backend API" }
      ]
    },
    {
      id: 11,
      stage: "Reporting & Visualization",
      role: "ADMIN + STUDENT",
      icon: <FaSearchPlus />,
      color: "from-lime-600 to-lime-400",
      bgColor: "bg-lime-500/10",
      borderColor: "border-lime-500/30",
      steps: [
        { task: "Generate Performance Reports", platform: "Web CMS" },
        { task: "Graphical Performance Representation", platform: "Web CMS/Mobile" },
        { task: "Export Reports (PDF/Excel)", platform: "Web CMS" }
      ]
    }
  ];

  // Technology Stack
  const techStack = [
    {
      title: "Web CMS",
      tech: "React 18 + Tailwind CSS",
      icon: <FaDesktop className="text-blue-500" />,
      purpose: "Complex data tables, bulk CSV uploads, dashboard visualization"
    },
    {
      title: "Mobile App",
      tech: "React Native + Expo",
      icon: <FaMobileAlt className="text-purple-500" />,
      purpose: "Push notifications, offline access, student/teacher mobile experience"
    },
    {
      title: "Backend API",
      tech: "NestJS + TypeScript",
      icon: <FaServer className="text-cyan-500" />,
      purpose: "Business logic, RBAC, JWT authentication, data validation"
    },
    {
      title: "Database",
      tech: "PostgreSQL",
      icon: <FaDatabase className="text-emerald-500" />,
      purpose: "Relational integrity, complex queries, ACID compliance"
    }
  ];

  // Security Features
  const securityFeatures = [
    {
      title: "User Authentication",
      icon: <FaUserCheck />,
      color: "from-blue-600 to-blue-400",
      features: [
        "JWT Token-based Authentication (Access + Refresh)",
        "Bcrypt Password Hashing",
        "Token Expiry: 15min (Access), 7 days (Refresh)",
        "Login with Email/Username & Password",
        "Forgot Password with OTP Verification"
      ]
    },
    {
      title: "Role-Based Access Control",
      icon: <FaUserShield />,
      color: "from-purple-600 to-purple-400",
      features: [
        "4 User Roles: Super Admin, Admin, Teacher, Student",
        "NestJS @Roles() Guard Decorator",
        "JWT Payload includes User Role & Permissions",
        "Route-level Access Control",
        "Resource Ownership Validation"
      ]
    },
    {
      title: "Data Validation",
      icon: <FaClipboardCheck />,
      color: "from-emerald-600 to-emerald-400",
      features: [
        "Class-validator DTOs on All Endpoints",
        "Frontend Form Validation (Yup/Zod)",
        "Marks Range Validation (0-100)",
        "Unique Constraint Checks (Subject Code, Email)",
        "Date Range Validation (Semester Overlaps)"
      ]
    },
    {
      title: "Push Notification System",
      icon: <FaBell />,
      color: "from-orange-600 to-orange-400",
      features: [
        "Firebase Cloud Messaging Integration",
        "Result Published Notifications to Students",
        "Teacher Assignment Alerts",
        "Student Approval/Rejection Notifications",
        "Enrollment Confirmation Alerts"
      ]
    }
  ];

  // User Roles
  const userRoles = [
    {
      role: "Super Admin",
      icon: <FaKey />,
      color: "from-red-600 to-red-400",
      responsibilities: [
        "System initialization & configuration",
        "Create admin accounts",
        "Global settings management",
        "Full system access"
      ]
    },
    {
      role: "Admin",
      icon: <FaUserShield />,
      color: "from-blue-600 to-blue-400",
      responsibilities: [
        "Subject catalog management",
        "Teacher onboarding & management",
        "Semester configuration",
        "Student verification & approval",
        "Result publishing"
      ]
    },
    {
      role: "Teacher",
      icon: <FaChalkboardTeacher />,
      color: "from-emerald-600 to-emerald-400",
      responsibilities: [
        "View assigned subjects",
        "Enter student marks",
        "Submit final results",
        "View subject-wise analytics"
      ]
    },
    {
      role: "Student",
      icon: <FaGraduationCap />,
      color: "from-orange-600 to-orange-400",
      responsibilities: [
        "Register & enroll in semesters",
        "Select subjects",
        "View results & GPA",
        "Track academic performance"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#080b14] to-[#0a0e1a] text-slate-300 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#080b14]/95 backdrop-blur-xl border-b border-slate-800/50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-blue-500 p-3 rounded-xl shadow-lg shadow-blue-500/30">
              <FaProjectDiagram className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight uppercase">EMS Enterprise</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Educational Management System</p>
            </div>
          </div>

          <nav className="flex bg-slate-900/60 p-1.5 rounded-2xl border border-slate-700/50 shadow-xl">
            {['Lifecycle', 'Workflow', 'Architecture', 'Security', 'Roles'].map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t.toLowerCase())}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${activeTab === t.toLowerCase()
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                {t}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Lifecycle View */}
        {activeTab === 'lifecycle' && (
          <div className="animate-in fade-in duration-700">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 space-y-4">
                <h2 className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-6">Operational Phases</h2>
                {systemCycle.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center gap-4 ${activeStep === idx
                      ? 'bg-slate-900 border-blue-500/50 shadow-2xl'
                      : 'bg-slate-900/30 border-slate-800 opacity-50 hover:opacity-100'
                      }`}
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shrink-0 shadow-lg`}>
                      {step.icon}
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-slate-500 uppercase leading-none mb-1">{step.role}</div>
                      <div className="text-sm font-bold text-slate-100">{step.stage}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-black text-white bg-gradient-to-r ${systemCycle[activeStep].color} shadow-lg`}>
                    PHASE {activeStep + 1}
                  </span>
                  <FaArrowRight className="text-slate-600" />
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                    {systemCycle[activeStep].platform}
                  </span>
                </div>

                <h3 className="text-4xl font-black text-white mb-4 tracking-tight">
                  {systemCycle[activeStep].stage}
                </h3>

                <p className="text-sm text-blue-400 font-mono mb-8 bg-blue-500/5 p-5 rounded-xl border border-blue-500/20">
                  {systemCycle[activeStep].why}
                </p>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-3">
                    Execution Steps
                  </h4>
                  {systemCycle[activeStep].details.map((detail, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-start gap-4 p-5 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800/50 transition-colors"
                    >
                      <FaCheckCircle className="text-blue-500 mt-0.5 shrink-0" />
                      <p className="text-slate-200 text-sm leading-relaxed">{detail}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % systemCycle.length)}
                  className="mt-8 w-full bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg"
                >
                  Next Phase →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Workflow View */}
        {activeTab === 'workflow' && (
          <div className="animate-in fade-in duration-700">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-white mb-3 uppercase">Complete System Workflow</h2>
              <p className="text-slate-400 max-w-3xl mx-auto">
                End-to-end process flow covering all user roles and system operations
              </p>
            </div>

            <div className="max-w-5xl mx-auto space-y-6">
              {systemFlow.map((stage, idx) => (
                <div key={stage.id}>
                  <div className={`${stage.bgColor} border-2 ${stage.borderColor} rounded-3xl p-8 transition-all hover:scale-[1.01] hover:shadow-2xl`}>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stage.color} flex items-center justify-center text-white text-2xl shadow-lg`}>
                          {stage.icon}
                        </div>
                        <div>
                          <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                            Stage {stage.id} • {stage.role}
                          </div>
                          <h3 className="text-2xl font-black text-white uppercase tracking-tight">{stage.stage}</h3>
                        </div>
                      </div>
                      <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${stage.color} text-white text-xs font-black`}>
                        {stage.steps.length} STEPS
                      </div>
                    </div>

                    <div className="space-y-3">
                      {stage.steps.map((step, stepIdx) => (
                        <div
                          key={stepIdx}
                          className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 hover:bg-slate-800/50 transition-all flex items-center justify-between"
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stage.color} flex items-center justify-center text-white text-xs font-black`}>
                              {stepIdx + 1}
                            </div>
                            <p className="text-sm text-slate-200 font-semibold">{step.task}</p>
                          </div>
                          <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-3 py-1 rounded-lg uppercase">
                            {step.platform}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {idx < systemFlow.length - 1 && (
                    <div className="flex justify-center py-4">
                      <FaArrowDown className="text-slate-600 text-3xl" />
                    </div>
                  )}
                </div>
              ))}

              <div className="mt-12 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-2 border-emerald-500/30 rounded-3xl p-8 text-center">
                <FaCheckDouble className="text-emerald-500 text-5xl mx-auto mb-4" />
                <h4 className="text-2xl font-black text-white mb-2">SYSTEM WORKFLOW COMPLETE</h4>
                <p className="text-sm text-slate-400">All stages operational and integrated</p>
              </div>
            </div>
          </div>
        )}

        {/* Architecture View */}
        {activeTab === 'architecture' && (
          <div className="animate-in fade-in duration-700 space-y-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-white mb-3 uppercase">System Architecture</h2>
              <p className="text-slate-400 max-w-3xl mx-auto">
                Modern, scalable architecture built on React, React Native, NestJS, and PostgreSQL
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {techStack.map((stack, i) => (
                <div
                  key={i}
                  className="bg-slate-900/60 border border-slate-800 p-8 rounded-3xl hover:border-blue-500/50 transition-all group"
                >
                  <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{stack.icon}</div>
                  <h4 className="text-xl font-bold text-white mb-2 uppercase">{stack.title}</h4>
                  <p className="text-xs font-mono text-slate-500 mb-4">{stack.tech}</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{stack.purpose}</p>
                </div>
              ))}
            </div>

            <div className="bg-slate-900/30 border border-slate-800 rounded-3xl p-12">
              <h3 className="text-center text-2xl font-black text-white mb-12 uppercase">
                System Flow Architecture
              </h3>
              <div className="flex flex-col items-center gap-8">
                <div className="flex flex-wrap justify-center gap-6">
                  <div className="px-8 py-4 border-2 border-blue-500 bg-blue-500/10 rounded-xl font-bold text-blue-400 flex items-center gap-3">
                    <FaDesktop className="text-2xl" />
                    <span>Web CMS (React)</span>
                  </div>
                  <div className="px-8 py-4 border-2 border-purple-500 bg-purple-500/10 rounded-xl font-bold text-purple-400 flex items-center gap-3">
                    <FaMobileAlt className="text-2xl" />
                    <span>Mobile App (React Native)</span>
                  </div>
                </div>

                <div className="text-slate-600 text-sm font-mono">HTTPS (JWT Auth)</div>
                <FaArrowDown className="text-blue-500 text-3xl animate-bounce" />

                <div className="px-12 py-6 bg-cyan-600 text-white rounded-2xl shadow-2xl font-black uppercase text-lg flex items-center gap-3">
                  <FaServer className="text-2xl" />
                  <span>NestJS API (JWT / RBAC)</span>
                </div>

                <FaArrowDown className="text-emerald-500 text-3xl animate-bounce" />

                <div className="px-12 py-6 bg-emerald-600 text-white rounded-2xl shadow-2xl font-black uppercase text-lg flex items-center gap-3">
                  <FaDatabase className="text-2xl" />
                  <span>PostgreSQL Database</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Security View */}
        {activeTab === 'security' && (
          <div className="animate-in fade-in duration-700">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-white mb-3 uppercase">Security & Authentication</h2>
              <p className="text-slate-400 max-w-3xl mx-auto">
                Enterprise-grade security with JWT authentication, RBAC, validation, and notification systems
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {securityFeatures.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 hover:border-blue-500/30 transition-all"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white text-2xl shadow-lg`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-black text-white uppercase">{feature.title}</h3>
                  </div>

                  <div className="space-y-3">
                    {feature.features.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="flex items-start gap-3 bg-slate-950/50 border border-slate-800 rounded-xl p-4"
                      >
                        <FaCheckCircle className="text-blue-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-slate-300 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Roles View */}
        {activeTab === 'roles' && (
          <div className="animate-in fade-in duration-700">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-white mb-3 uppercase">User Roles & Responsibilities</h2>
              <p className="text-slate-400 max-w-3xl mx-auto">
                Four distinct roles with specific permissions and capabilities
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {userRoles.map((user, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 hover:border-blue-500/30 transition-all"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${user.color} flex items-center justify-center text-white text-3xl shadow-lg`}>
                      {user.icon}
                    </div>
                    <h3 className="text-2xl font-black text-white uppercase">{user.role}</h3>
                  </div>

                  <div className="space-y-3">
                    {user.responsibilities.map((resp, respIdx) => (
                      <div
                        key={respIdx}
                        className="flex items-start gap-3 bg-slate-950/50 border border-slate-800 rounded-xl p-4"
                      >
                        <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${user.color} flex items-center justify-center text-white text-xs font-black shrink-0`}>
                          {respIdx + 1}
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">{resp}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 bg-[#05070d] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-8 mb-8">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <FaProjectDiagram className="text-blue-500 text-2xl" />
                <h3 className="text-xl font-black text-white uppercase">EMS Enterprise</h3>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Comprehensive academic management platform for modern educational institutions
              </p>
            </div>

            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Quick Links</h5>
              <ul className="space-y-2">
                {['Lifecycle', 'Workflow', 'Architecture', 'Security', 'Roles'].map((tab) => (
                  <li key={tab}>
                    <button
                      onClick={() => {
                        setActiveTab(tab.toLowerCase());
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-xs text-slate-500 hover:text-blue-400 transition-colors"
                    >
                      {tab}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Key Features</h5>
              <ul className="space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-blue-500 text-[10px]" />
                  <span>RBAC Authorization</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-blue-500 text-[10px]" />
                  <span>Push Notifications</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-blue-500 text-[10px]" />
                  <span>Performance Analytics</span>
                </li>
                <li className="flex items-center gap-2">
                  <FaCheckCircle className="text-blue-500 text-[10px]" />
                  <span>Mobile & Web Access</span>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Technology</h5>
              <ul className="space-y-2 text-xs text-slate-500">
                <li>React + React Native</li>
                <li>NestJS + TypeScript</li>
                <li>PostgreSQL Database</li>
                <li>JWT Authentication</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-600">
              © 2024 EMS Enterprise. Educational Management System.
            </p>
            <div className="flex gap-3">
              <span className="text-[10px] font-mono bg-slate-900 px-3 py-1 rounded border border-slate-800 text-emerald-500">SECURE</span>
              <span className="text-[10px] font-mono bg-slate-900 px-3 py-1 rounded border border-slate-800 text-blue-500">SCALABLE</span>
              <span className="text-[10px] font-mono bg-slate-900 px-3 py-1 rounded border border-slate-800 text-purple-500">RELIABLE</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;