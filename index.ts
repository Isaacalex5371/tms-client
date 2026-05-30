// import { Temporal } from "@js-temporal/polyfill";

import { CourseStatus, describeCourse } from "./models/course.model";
import type studentModel = require("./models/student.model");
import { AssessmentItem, calculateGrade } from "./models/assessment.model";
import { Temporal } from "@js-temporal/polyfill";
import { EnrollmentStatus,describeEnrollment } from "./models/enrollment.model";
// import { Student } from "./models/student.model";
const student: studentModel.Student = {
id: "STU-001", name: "Hana Tadesse", enrollmentDate: Temporal.Now.instant(), };
// Try these what does the compiler say?
// student.id = "STU-999";
// console.log(student.gpa.toFixed(2));
console.log(student.gpa?.toFixed(2) ?? "Not yet graded");

const quiz: AssessmentItem = {
id: "QUIZ-001",
kind: "quiz", title: "SQL Basics", correctAnswers: 8, totalQuestions: 10, };
const lab: AssessmentItem = {
id: "LAB-001", kind: "lab", title: "REST API Project", functionalityScore: 85, codeQualityScore: 90, };
console.log(`Quiz grade: ${calculateGrade(quiz)}%`); // 80
console.log(`Lab grade: ${calculateGrade(lab)}%`); // 87

const pending: EnrollmentStatus = {
status: "PENDING", requestedAt: Temporal.Now.instant(), studentId: "STU-001", courseId: "CRS-101", };
console.log(describeEnrollment(pending));

// quiz.id = "QUIZ-999";

const webDev: CourseStatus = {
status: "ACTIVE", enrolledCount: 28, startDate: Temporal.PlainDate.from("2026-09-01"), };
console.log(describeCourse(webDev));

