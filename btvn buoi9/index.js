const projects = [
    { id: 1, name: "Website Bán Hàng", budget: 15000000, status: "completed", deadline: "2026-10-15" },
    { id: 2, name: "App Quản Lý Chi Tiêu", budget: 8000000, status: "in-progress", deadline: "2026-12-25" },
    { id: 3, name: "Hệ Thống Đặt Vé", budget: 25000000, status: "in-progress", deadline: "2026-11-30" },
    { id: 4, name: "Landing Page Sự Kiện", budget: 5000000, status: "completed", deadline: "2026-09-01" },
    { id: 5, name: "Nền Tảng Học Trực Tuyến", budget: 40000000, status: "pending", deadline: "2027-02-10" }
];
projects.forEach((project) => {
  console.log(`Dự án: ${project.name} - Ngân sách: ${project.budget} VNĐ`);
});

// Cau 2: map()
const projectSummaries = projects.map((project) => ({
  name: project.name,
  isHighBudget: project.budget >= 15000000,
}));
console.log(projectSummaries);
//cau 3: filter()
const evenProjects = projects.filter((project) =>
     project.status === "in-progress" && project.budget > 10000000);
console.log(evenProjects);
// Cau 4: find()
const firstProject = projects.find((project) => project.status === "completed");
console.log(firstProject);
// Cau 5: some()
const oneProjects = projects.some((project) => project.status === "pending");
console.log(oneProjects);
// Cau 6: every()
const allProjects = projects.every((project) => project.budget >= 5000000);
console.log(allProjects);
// Cau 7: sort()
const newProjects = [...projects]; // Tạo một bản sao của mảng projects để không thay đổi mảng gốc
const sortedProjects = newProjects.sort((a, b) => b.budget - a.budget);
console.log(sortedProjects);
// Cau 8: filter() + date()
const upcomingProjects = projects.filter((project) => project.status !== "completed" && new Date(project.deadline) < new Date("2026-12-14"));
console.log(upcomingProjects);
// Cau 9:  Object.entries()
const projectEntries = Object.entries(projects[0]);
projectEntries.forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});
