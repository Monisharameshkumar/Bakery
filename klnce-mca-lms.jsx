import React, { useState, useMemo } from "react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, BarChart, Bar
} from "recharts";
import {
  GraduationCap, Users, ShieldCheck, ArrowLeft, Bell, Calendar, BookOpen,
  FileText, ClipboardCheck, TrendingUp, CheckCircle2, Clock, AlertTriangle,
  FolderOpen, Video, Link as LinkIcon, Download, ChevronRight, LogOut
} from "lucide-react";

/* ---------------------------------------------------------
   KLNCE · Department of MCA · Learning Management System
   Prototype — client-side only, mock data, no real backend.
--------------------------------------------------------- */

const TOKENS = {
  navy: "#14213D",
  navyDeep: "#0D1730",
  slate: "#48557A",
  teal: "#1E9C93",
  tealSoft: "#E4F4F2",
  bg: "#F3F4F7",
  card: "#FFFFFF",
  success: "#1C9963",
  warning: "#C9871F",
  error: "#C24F44",
  ink: "#1B1F2A",
  inkSoft: "#6B7280",
  line: "#E6E8EE",
};

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
`;

const SUBJECT_COLORS = ["#1E9C93", "#7A6BC7", "#C9871F", "#4C7CD6", "#C24F44", "#2C9A5B"];

const STUDENT = {
  name: "Priyadharshini R",
  reg: "9231MC0021",
  batch: "2024–2026 MCA",
  section: "A",
  semester: 3,
  attendance: 87,
  cgpa: 8.42,
  subjects: [
    { code: "MC301", name: "Cloud Computing", teacher: "Ganesh S", color: 0, cia: [22, 24], best2avg: 23 },
    { code: "MC302", name: "Machine Learning", teacher: "Revathi K", color: 1, cia: [19, 21], best2avg: 20 },
    { code: "MC303", name: "Software Architecture", teacher: "Muthu Kumar", color: 2, cia: [24, 23], best2avg: 23.5 },
    { code: "MC304", name: "Mobile App Dev", teacher: "Ganesh S", color: 3, cia: [21, 20], best2avg: 20.5 },
    { code: "MC305", name: "Data Warehousing", teacher: "Lakshmi N", color: 4, cia: [18, 22], best2avg: 20 },
  ],
  attendanceTrend: [
    { month: "Feb", pct: 92 }, { month: "Mar", pct: 88 }, { month: "Apr", pct: 84 },
    { month: "May", pct: 86 }, { month: "Jun", pct: 89 }, { month: "Jul", pct: 87 },
  ],
  timetableToday: [
    { time: "9:10", subject: "Cloud Computing", room: "MCA-201" },
    { time: "10:10", subject: "Machine Learning", room: "MCA-201" },
    { time: "11:40", subject: "Software Architecture", room: "MCA-Lab 2" },
    { time: "2:00", subject: "Mobile App Dev", room: "MCA-201" },
  ],
  announcements: [
    { title: "CIA-2 marks published for Cloud Computing", time: "2h ago", from: "Ganesh S" },
    { title: "Lab manual updated — Mobile App Dev", time: "1d ago", from: "Ganesh S" },
    { title: "Semester feedback form opens Friday", time: "3d ago", from: "HOD Office" },
  ],
};

const TEACHER = {
  name: "Ganesh S",
  designation: "Assistant Professor",
  subjects: [
    { code: "MC301", name: "Cloud Computing", sem: 3, students: 58, pendingUploads: 1 },
    { code: "MC304", name: "Mobile App Dev", sem: 3, students: 58, pendingUploads: 0 },
    { code: "MC104", name: "Programming in C", sem: 1, students: 62, pendingUploads: 2 },
  ],
  attendanceToday: { present: 51, absent: 7, total: 58 },
  pendingMarks: 12,
  recentActivity: [
    { text: "Uploaded lecture notes — Cloud Deployment Models", time: "1h ago" },
    { text: "Marked attendance — MC301, Section A", time: "3h ago" },
    { text: "Updated CIA-2 marks for 34 students", time: "Yesterday" },
  ],
};

const HOD = {
  name: "Dr. S. Meenakshi",
  designation: "Head of Department, MCA",
  totals: { students: 342, present: 298, absent: 44 },
  facultyActivity: [
    { name: "Ganesh S", subjects: "Cloud Computing, Python, Mobile Dev", lastActive: "1h ago", uploads: 6 },
    { name: "Revathi K", subjects: "Machine Learning", lastActive: "4h ago", uploads: 3 },
    { name: "Muthu Kumar", subjects: "Software Architecture", lastActive: "Yesterday", uploads: 2 },
    { name: "Lakshmi N", subjects: "Data Warehousing", lastActive: "2d ago", uploads: 1 },
  ],
  semesterPerformance: [
    { sem: "Sem 1", avg: 74 }, { sem: "Sem 2", avg: 78 }, { sem: "Sem 3", avg: 81 },
  ],
  pendingApprovals: [
    { type: "Leave", who: "Kavin S (Reg 9231MC0044)", detail: "Medical leave, 2 days" },
    { type: "Leave", who: "Ganesh S", detail: "Faculty leave, 1 day" },
    { type: "Marks", who: "Lakshmi N", detail: "CIA-2, Data Warehousing pending review" },
  ],
};

/* ---------------- shared bits ---------------- */

function Logo({ size = 40 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.28,
      background: `linear-gradient(155deg, ${TOKENS.navy}, ${TOKENS.navyDeep})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "#EAF0FF", fontFamily: "Fraunces, serif", fontWeight: 700,
      fontSize: size * 0.4, letterSpacing: "-0.02em", flexShrink: 0,
      boxShadow: "0 6px 16px rgba(20,33,61,0.25)",
    }}>K</div>
  );
}

function Ring({ value, size = 96, stroke = 10, color = TOKENS.teal, label, sub }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={TOKENS.line} strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ fontFamily: "IBM Plex Mono, monospace", fontWeight: 600, fontSize: size * 0.22, color: TOKENS.ink }}>{value}%</div>
        {sub && <div style={{ fontSize: 10, color: TOKENS.inkSoft }}>{sub}</div>}
      </div>
      {label && <div style={{ textAlign: "center", marginTop: 6, fontSize: 12, color: TOKENS.inkSoft }}>{label}</div>}
    </div>
  );
}

function Card({ children, style = {}, pad = 20 }) {
  return (
    <div style={{
      background: TOKENS.card, borderRadius: 18, padding: pad,
      border: `1px solid ${TOKENS.line}`,
      boxShadow: "0 1px 2px rgba(20,33,61,0.04), 0 8px 24px rgba(20,33,61,0.04)",
      ...style,
    }}>{children}</div>
  );
}

function SectionTitle({ children, icon: Icon }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
      {Icon && <Icon size={16} color={TOKENS.slate} />}
      <div style={{ fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: 16, color: TOKENS.ink }}>{children}</div>
    </div>
  );
}

function TopBar({ roleLabel, name, onBack, onLogout }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "14px 24px", background: TOKENS.navy, color: "#fff",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={iconBtnStyle}><ArrowLeft size={16} /></button>
        <Logo size={30} />
        <div>
          <div style={{ fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: 14, lineHeight: 1.1 }}>KLNCE MCA LMS</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>{roleLabel}</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Bell size={17} style={{ opacity: 0.85 }} />
        <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.2)" }} />
        <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
        <button onClick={onLogout} style={iconBtnStyle}><LogOut size={15} /></button>
      </div>
    </div>
  );
}

const iconBtnStyle = {
  background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 10,
  width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center",
  color: "#fff", cursor: "pointer",
};

const pillStyle = (bg, color) => ({
  background: bg, color, fontSize: 11, fontWeight: 600, padding: "3px 10px",
  borderRadius: 999, display: "inline-flex", alignItems: "center", gap: 4,
});

/* ---------------- Home ---------------- */

function Home({ onSelectRole }) {
  const roles = [
    { id: "student", label: "Student Login", desc: "Attendance, marks, classrooms & announcements.", icon: GraduationCap, color: TOKENS.teal },
    { id: "teacher", label: "Teacher Login", desc: "Manage classrooms, attendance & internal marks.", icon: Users, color: TOKENS.slate },
    { id: "hod", label: "HOD Login", desc: "Department-wide oversight & approvals.", icon: ShieldCheck, color: TOKENS.navy },
  ];
  return (
    <div style={{
      minHeight: "100%", background: `linear-gradient(180deg, ${TOKENS.navyDeep} 0%, ${TOKENS.navy} 38%, ${TOKENS.bg} 38%)`,
      display: "flex", flexDirection: "column", alignItems: "center", padding: "56px 20px 40px",
    }}>
      <Logo size={64} />
      <div style={{ marginTop: 18, fontFamily: "Fraunces, serif", fontWeight: 700, fontSize: 28, color: "#fff", letterSpacing: "-0.01em" }}>
        KLNCE MCA LMS
      </div>
      <div style={{ marginTop: 4, fontSize: 13, color: "rgba(255,255,255,0.75)", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        Department of Master of Computer Applications
      </div>

      <div style={{
        marginTop: 40, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: 18, width: "100%", maxWidth: 800,
      }}>
        {roles.map((r) => (
          <Card key={r.id} pad={22} style={{ cursor: "pointer", transition: "transform 0.15s" }}>
            <div onClick={() => onSelectRole(r.id)}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, background: `${r.color}18`,
                display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14,
              }}>
                <r.icon size={22} color={r.color} />
              </div>
              <div style={{ fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: 16, color: TOKENS.ink, marginBottom: 6 }}>{r.label}</div>
              <div style={{ fontSize: 13, color: TOKENS.inkSoft, lineHeight: 1.5, marginBottom: 14 }}>{r.desc}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 600, color: r.color }}>
                Continue <ChevronRight size={14} />
              </div>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 32, fontSize: 12, color: TOKENS.inkSoft }}>
        KLN College of Engineering · Prototype build — not affiliated with production systems
      </div>
    </div>
  );
}

/* ---------------- Login ---------------- */

function Login({ role, onBack, onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const meta = {
    student: { title: "Student Login", color: TOKENS.teal, icon: GraduationCap },
    teacher: { title: "Teacher Login", color: TOKENS.slate, icon: Users },
    hod: { title: "HOD Login", color: TOKENS.navy, icon: ShieldCheck },
  }[role];

  return (
    <div style={{ minHeight: "100%", background: TOKENS.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <Card pad={32} style={{ width: "100%", maxWidth: 380 }}>
        <button onClick={onBack} style={{ ...iconBtnStyle, background: TOKENS.bg, color: TOKENS.ink, marginBottom: 18 }}>
          <ArrowLeft size={15} />
        </button>
        <div style={{
          width: 46, height: 46, borderRadius: 12, background: `${meta.color}18`,
          display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14,
        }}>
          <meta.icon size={22} color={meta.color} />
        </div>
        <div style={{ fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: 20, marginBottom: 4 }}>{meta.title}</div>
        <div style={{ fontSize: 13, color: TOKENS.inkSoft, marginBottom: 24 }}>Sign in with your college email.</div>

        <label style={labelStyle}>College Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@klnce.edu" style={inputStyle} />
        <label style={{ ...labelStyle, marginTop: 14 }}>Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••••" style={inputStyle} />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14, fontSize: 12 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, color: TOKENS.inkSoft }}>
            <input type="checkbox" /> Remember me
          </label>
          <span style={{ color: meta.color, cursor: "pointer", fontWeight: 500 }}>Forgot password?</span>
        </div>

        <button
          onClick={() => onSuccess(role)}
          style={{
            marginTop: 22, width: "100%", padding: "12px 0", borderRadius: 12, border: "none",
            background: meta.color, color: "#fff", fontWeight: 600, fontSize: 14, cursor: "pointer",
          }}
        >
          Sign in (demo)
        </button>
        <div style={{ marginTop: 14, textAlign: "center", fontSize: 12, color: TOKENS.inkSoft }}>
          This is a prototype — any email/password will sign you in.
        </div>
      </Card>
    </div>
  );
}

const labelStyle = { display: "block", fontSize: 12, fontWeight: 600, color: TOKENS.ink, marginBottom: 6 };
const inputStyle = {
  width: "100%", padding: "10px 12px", borderRadius: 10, border: `1px solid ${TOKENS.line}`,
  fontSize: 14, fontFamily: "Inter, sans-serif", outline: "none", boxSizing: "border-box",
};

/* ---------------- Student Dashboard ---------------- */

function StudentDashboard({ onBack, onLogout, onOpenClassroom }) {
  const s = STUDENT;
  return (
    <div style={{ minHeight: "100%", background: TOKENS.bg }}>
      <TopBar roleLabel="Student" name={s.name} onBack={onBack} onLogout={onLogout} />
      <div style={{ padding: "22px 24px 40px", maxWidth: 1100, margin: "0 auto" }}>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
          <Card pad={20} style={{ flex: "1 1 260px", display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14, background: TOKENS.tealSoft,
              display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Fraunces, serif",
              fontWeight: 700, color: TOKENS.teal, fontSize: 20,
            }}>{s.name.split(" ")[0][0]}</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{s.name}</div>
              <div style={{ fontSize: 12, color: TOKENS.inkSoft, fontFamily: "IBM Plex Mono, monospace" }}>{s.reg}</div>
              <div style={{ fontSize: 12, color: TOKENS.inkSoft, marginTop: 2 }}>{s.batch} · Sec {s.section} · Sem {s.semester}</div>
            </div>
          </Card>
          <Card pad={16} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Ring value={s.attendance} size={78} sub="attendance" color={s.attendance >= 75 ? TOKENS.success : TOKENS.warning} />
            <div>
              <div style={{ fontSize: 12, color: TOKENS.inkSoft }}>Overall attendance</div>
              <div style={{ fontSize: 12, color: s.attendance >= 75 ? TOKENS.success : TOKENS.warning, fontWeight: 600, marginTop: 2 }}>
                {s.attendance >= 75 ? "Meets requirement" : "Below 75% requirement"}
              </div>
            </div>
          </Card>
          <Card pad={16} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 78, height: 78, borderRadius: "50%", background: TOKENS.navy,
              display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
            }}>
              <div style={{ color: "#fff", fontFamily: "IBM Plex Mono, monospace", fontWeight: 600, fontSize: 20 }}>{s.cgpa}</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 9 }}>CGPA</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: TOKENS.inkSoft }}>Cumulative GPA</div>
              <div style={{ fontSize: 12, color: TOKENS.inkSoft, marginTop: 2 }}>Semester 3 in progress</div>
            </div>
          </Card>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
            <Card>
              <SectionTitle icon={BookOpen}>My Classrooms</SectionTitle>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))", gap: 12 }}>
                {s.subjects.map((sub) => (
                  <div key={sub.code} onClick={() => onOpenClassroom(sub)} style={{
                    border: `1px solid ${TOKENS.line}`, borderRadius: 14, overflow: "hidden", cursor: "pointer",
                  }}>
                    <div style={{ height: 6, background: SUBJECT_COLORS[sub.color] }} />
                    <div style={{ padding: 12 }}>
                      <div style={{ fontSize: 11, color: TOKENS.inkSoft, fontFamily: "IBM Plex Mono, monospace" }}>{sub.code}</div>
                      <div style={{ fontWeight: 600, fontSize: 13.5, margin: "4px 0" }}>{sub.name}</div>
                      <div style={{ fontSize: 11.5, color: TOKENS.inkSoft }}>{sub.teacher}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SectionTitle icon={TrendingUp}>Attendance Trend</SectionTitle>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={s.attendanceTrend}>
                  <CartesianGrid stroke={TOKENS.line} vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: TOKENS.inkSoft }} axisLine={false} tickLine={false} />
                  <YAxis domain={[70, 100]} tick={{ fontSize: 11, fill: TOKENS.inkSoft }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="pct" stroke={TOKENS.teal} strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card>
              <SectionTitle icon={ClipboardCheck}>Internal Marks (Best 2 CIA)</SectionTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {s.subjects.map((sub) => (
                  <div key={sub.code} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 4, background: SUBJECT_COLORS[sub.color] }} />
                    <div style={{ flex: 1, fontSize: 13 }}>{sub.name}</div>
                    <div style={{ fontSize: 12, color: TOKENS.inkSoft }}>CIA1 {sub.cia[0]} · CIA2 {sub.cia[1]}</div>
                    <div style={{ fontFamily: "IBM Plex Mono, monospace", fontWeight: 600, fontSize: 13, width: 44, textAlign: "right" }}>{sub.best2avg}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
            <Card>
              <SectionTitle icon={Calendar}>Today's Timetable</SectionTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {s.timetableToday.map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, color: TOKENS.inkSoft, width: 44 }}>{t.time}</div>
                    <div style={{ width: 3, height: 26, borderRadius: 2, background: TOKENS.teal }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{t.subject}</div>
                      <div style={{ fontSize: 11, color: TOKENS.inkSoft }}>{t.room}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SectionTitle icon={Bell}>Announcements</SectionTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {s.announcements.map((a, i) => (
                  <div key={i} style={{ paddingBottom: 12, borderBottom: i < s.announcements.length - 1 ? `1px solid ${TOKENS.line}` : "none" }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{a.title}</div>
                    <div style={{ fontSize: 11, color: TOKENS.inkSoft, marginTop: 2 }}>{a.from} · {a.time}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Classroom ---------------- */

function Classroom({ subject, onBack }) {
  const files = [
    { icon: FileText, name: "Unit 3 — Deployment Models.pdf", meta: "2.4 MB · Notes" },
    { icon: Video, name: "Lecture 12 recording", meta: "48 min · Video" },
    { icon: FileText, name: "Lab Manual — Cloud Practicals.pdf", meta: "1.1 MB · Lab Manual" },
    { icon: LinkIcon, name: "AWS Free Tier setup guide", meta: "External link" },
    { icon: FileText, name: "Previous Year Questions 2024.pdf", meta: "860 KB · PYQ" },
  ];
  return (
    <div style={{ minHeight: "100%", background: TOKENS.bg }}>
      <div style={{ height: 8, background: SUBJECT_COLORS[subject.color] }} />
      <div style={{ padding: "18px 24px", maxWidth: 900, margin: "0 auto" }}>
        <button onClick={onBack} style={{ ...iconBtnStyle, background: TOKENS.card, color: TOKENS.ink, border: `1px solid ${TOKENS.line}`, marginBottom: 16 }}>
          <ArrowLeft size={15} />
        </button>
        <div style={{ fontSize: 11, color: TOKENS.inkSoft, fontFamily: "IBM Plex Mono, monospace" }}>{subject.code}</div>
        <div style={{ fontFamily: "Fraunces, serif", fontWeight: 700, fontSize: 24, margin: "4px 0 2px" }}>{subject.name}</div>
        <div style={{ fontSize: 13, color: TOKENS.inkSoft, marginBottom: 20 }}>{subject.teacher} · Semester {STUDENT.semester}</div>

        <Card style={{ marginBottom: 16 }}>
          <SectionTitle icon={Bell}>Announcement</SectionTitle>
          <div style={{ fontSize: 13.5, color: TOKENS.ink }}>CIA-2 marks have been published. Best two scores are used for your internal average — check the Marks tab on your dashboard.</div>
          <div style={{ fontSize: 11, color: TOKENS.inkSoft, marginTop: 6 }}>Pinned · 2h ago</div>
        </Card>

        <Card>
          <SectionTitle icon={FolderOpen}>Materials & Resources</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {files.map((f, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "12px 0",
                borderBottom: i < files.length - 1 ? `1px solid ${TOKENS.line}` : "none",
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, background: `${SUBJECT_COLORS[subject.color]}18`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <f.icon size={16} color={SUBJECT_COLORS[subject.color]} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500 }}>{f.name}</div>
                  <div style={{ fontSize: 11, color: TOKENS.inkSoft }}>{f.meta}</div>
                </div>
                <Download size={15} color={TOKENS.inkSoft} style={{ cursor: "pointer" }} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------- Teacher Dashboard ---------------- */

function TeacherDashboard({ onBack, onLogout }) {
  const t = TEACHER;
  const attendanceData = [
    { name: "Present", value: t.attendanceToday.present, color: TOKENS.success },
    { name: "Absent", value: t.attendanceToday.absent, color: TOKENS.error },
  ];
  return (
    <div style={{ minHeight: "100%", background: TOKENS.bg }}>
      <TopBar roleLabel="Teacher" name={t.name} onBack={onBack} onLogout={onLogout} />
      <div style={{ padding: "22px 24px 40px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: 20 }}>{t.name}</div>
          <div style={{ fontSize: 13, color: TOKENS.inkSoft }}>{t.designation} · MCA Department</div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
            <Card>
              <SectionTitle icon={BookOpen}>My Classrooms</SectionTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {t.subjects.map((sub, i) => (
                  <div key={sub.code} style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "10px 0",
                    borderBottom: i < t.subjects.length - 1 ? `1px solid ${TOKENS.line}` : "none",
                  }}>
                    <div style={{ width: 6, height: 34, borderRadius: 3, background: SUBJECT_COLORS[i % SUBJECT_COLORS.length] }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 500 }}>{sub.name} <span style={{ color: TOKENS.inkSoft, fontWeight: 400 }}>· Sem {sub.sem}</span></div>
                      <div style={{ fontSize: 11.5, color: TOKENS.inkSoft }}>{sub.students} students enrolled</div>
                    </div>
                    {sub.pendingUploads > 0 && (
                      <span style={pillStyle("#FCEFDC", TOKENS.warning)}>{sub.pendingUploads} pending upload{sub.pendingUploads > 1 ? "s" : ""}</span>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SectionTitle icon={Clock}>Recent Activity</SectionTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {t.recentActivity.map((a, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <CheckCircle2 size={15} color={TOKENS.success} style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13 }}>{a.text}</div>
                      <div style={{ fontSize: 11, color: TOKENS.inkSoft }}>{a.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
            <Card>
              <SectionTitle icon={ClipboardCheck}>Today's Attendance — MC301</SectionTitle>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <ResponsiveContainer width={110} height={110}>
                  <PieChart>
                    <Pie data={attendanceData} dataKey="value" innerRadius={32} outerRadius={50} paddingAngle={3}>
                      {attendanceData.map((d, i) => <Cell key={i} fill={d.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div>
                  <div style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 4, background: TOKENS.success }} /> Present — {t.attendanceToday.present}
                  </div>
                  <div style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 4, background: TOKENS.error }} /> Absent — {t.attendanceToday.absent}
                  </div>
                </div>
              </div>
            </Card>

            <Card style={{ background: `linear-gradient(155deg, ${TOKENS.navy}, ${TOKENS.navyDeep})`, color: "#fff" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <AlertTriangle size={17} color="#F5C77E" />
                <div style={{ fontWeight: 600, fontSize: 14 }}>Pending marks entry</div>
              </div>
              <div style={{ fontSize: 28, fontFamily: "IBM Plex Mono, monospace", fontWeight: 600 }}>{t.pendingMarks}</div>
              <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>students awaiting CIA-2 entry, MC104</div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- HOD Dashboard ---------------- */

function HodDashboard({ onBack, onLogout }) {
  const h = HOD;
  return (
    <div style={{ minHeight: "100%", background: TOKENS.bg }}>
      <TopBar roleLabel="HOD" name={h.name} onBack={onBack} onLogout={onLogout} />
      <div style={{ padding: "22px 24px 40px", maxWidth: 1150, margin: "0 auto" }}>
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontFamily: "Fraunces, serif", fontWeight: 600, fontSize: 20 }}>{h.name}</div>
          <div style={{ fontSize: 13, color: TOKENS.inkSoft }}>{h.designation}</div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 20 }}>
          <Card pad={18} style={{ flex: "1 1 160px" }}>
            <div style={{ fontSize: 12, color: TOKENS.inkSoft }}>Total students</div>
            <div style={{ fontFamily: "IBM Plex Mono, monospace", fontWeight: 600, fontSize: 26, marginTop: 4 }}>{h.totals.students}</div>
          </Card>
          <Card pad={18} style={{ flex: "1 1 160px" }}>
            <div style={{ fontSize: 12, color: TOKENS.inkSoft }}>Present today</div>
            <div style={{ fontFamily: "IBM Plex Mono, monospace", fontWeight: 600, fontSize: 26, marginTop: 4, color: TOKENS.success }}>{h.totals.present}</div>
          </Card>
          <Card pad={18} style={{ flex: "1 1 160px" }}>
            <div style={{ fontSize: 12, color: TOKENS.inkSoft }}>Absent today</div>
            <div style={{ fontFamily: "IBM Plex Mono, monospace", fontWeight: 600, fontSize: 26, marginTop: 4, color: TOKENS.error }}>{h.totals.absent}</div>
          </Card>
          <Card pad={18} style={{ flex: "1 1 160px" }}>
            <div style={{ fontSize: 12, color: TOKENS.inkSoft }}>Attendance rate</div>
            <div style={{ fontFamily: "IBM Plex Mono, monospace", fontWeight: 600, fontSize: 26, marginTop: 4 }}>
              {Math.round((h.totals.present / h.totals.students) * 100)}%
            </div>
          </Card>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
            <Card>
              <SectionTitle icon={Users}>Faculty Activity</SectionTitle>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {h.facultyActivity.map((f, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "11px 0",
                    borderBottom: i < h.facultyActivity.length - 1 ? `1px solid ${TOKENS.line}` : "none",
                  }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: 10, background: TOKENS.tealSoft,
                      display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: TOKENS.teal, fontSize: 13,
                    }}>{f.name[0]}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 500 }}>{f.name}</div>
                      <div style={{ fontSize: 11.5, color: TOKENS.inkSoft }}>{f.subjects}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 11, color: TOKENS.inkSoft }}>{f.lastActive}</div>
                      <div style={{ fontSize: 11, color: TOKENS.teal, fontWeight: 600 }}>{f.uploads} uploads</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SectionTitle icon={TrendingUp}>Semester Performance (avg %)</SectionTitle>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={h.semesterPerformance}>
                  <CartesianGrid stroke={TOKENS.line} vertical={false} />
                  <XAxis dataKey="sem" tick={{ fontSize: 11, fill: TOKENS.inkSoft }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: TOKENS.inkSoft }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="avg" fill={TOKENS.navy} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          <Card>
            <SectionTitle icon={ClipboardCheck}>Pending Approvals</SectionTitle>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {h.pendingApprovals.map((p, i) => (
                <div key={i} style={{ borderBottom: i < h.pendingApprovals.length - 1 ? `1px solid ${TOKENS.line}` : "none", paddingBottom: 12 }}>
                  <span style={pillStyle(p.type === "Leave" ? "#FCEFDC" : TOKENS.tealSoft, p.type === "Leave" ? TOKENS.warning : TOKENS.teal)}>{p.type}</span>
                  <div style={{ fontSize: 13, fontWeight: 500, marginTop: 6 }}>{p.who}</div>
                  <div style={{ fontSize: 12, color: TOKENS.inkSoft }}>{p.detail}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ---------------- App shell ---------------- */

export default function App() {
  const [view, setView] = useState({ screen: "home" });

  const goHome = () => setView({ screen: "home" });

  return (
    <div style={{ fontFamily: "Inter, sans-serif", color: TOKENS.ink, minHeight: "100vh", background: TOKENS.bg }}>
      <style>{FONT_IMPORT}</style>
      {view.screen === "home" && <Home onSelectRole={(role) => setView({ screen: "login", role })} />}
      {view.screen === "login" && (
        <Login role={view.role} onBack={goHome} onSuccess={(role) => setView({ screen: "dashboard", role })} />
      )}
      {view.screen === "dashboard" && view.role === "student" && (
        <StudentDashboard onBack={goHome} onLogout={goHome} onOpenClassroom={(subject) => setView({ screen: "classroom", role: "student", subject })} />
      )}
      {view.screen === "dashboard" && view.role === "teacher" && (
        <TeacherDashboard onBack={goHome} onLogout={goHome} />
      )}
      {view.screen === "dashboard" && view.role === "hod" && (
        <HodDashboard onBack={goHome} onLogout={goHome} />
      )}
      {view.screen === "classroom" && (
        <Classroom subject={view.subject} onBack={() => setView({ screen: "dashboard", role: "student" })} />
      )}
    </div>
  );
}
