const schedule = {
  "ياسين البطاط": ["الأحد"],
  "علي الحساني": ["الاثنين"],
  "علي الياسري": ["الثلاثاء"],
  "علي الشاوي": ["الأربعاء"],
  "فرحان الحيدري": ["الخميس"],
  "محسن السالم": ["الجمعة"],
  "حمزة العواجي": ["السبت"],
  "شبيب البطاط": ["الأحد"],
  "ابو الحسن العلواني": ["الاثنين", "الأربعاء"],
  "حسن المويل": ["الثلاثاء", "الخميس"],
  "منتظر الحساني": ["الجمعة", "الأحد"],
  "حسين السوداني": ["السبت", "الاثنين"],
  "كرار البخاتري": ["الثلاثاء", "الخميس", "الأحد"],
  "محمد الحلفي": ["الأربعاء", "الجمعة", "الاثنين"],
  "مرتضى العبادي": ["السبت", "الثلاثاء", "الخميس", "الأحد"],
  "ضياء الخفاجي": ["الأربعاء", "الجمعة", "الاثنين"],
  "حسن العواجي": ["السبت", "الاثنين", "الاربعاء", "الجمعة"],
  "حسن الصاحي": ["الثلاثاء", "الخميس", "السبت", "الأحد"],
  "حبيب البطاط": ["الثلاثاء", "الخميس", "السبت", "الاحد"],
  "محمد السلمي": ["الأربعاء", "الجمعة", "الاثنين"],
  "مازن السوداني": ["الثلاثاء", "الخميس", "السبت", "الأحد"],
  "علي العواجي": ["الأربعاء", "الجمعة", "الاثنين"],
  "محمد البزوني": ["الاثنين", "الأربعاء", "الجمعة", "السبت"],
  "وليد الحيدري": ["الثلاثاء", "الخميس", "السبت", "الأحد"]
};

// إدراج الأسماء تلقائيًا في القائمة
const nameSelect = document.getElementById("nameSelect");
Object.keys(schedule).forEach(name => {
  const option = document.createElement("option");
  option.value = name;
  option.textContent = name;
  nameSelect.appendChild(option);
});

function showSchedule() {
  const selectedName = nameSelect.value;
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "";

  if (!selectedName) {
    resultDiv.textContent = "يرجى اختيار اسم من القائمة.";
    return;
  }

  const days = schedule[selectedName];
  if (days && days.length > 0) {
    const cleanDays = days.filter(day => day.trim() !== "");
    resultDiv.innerHTML = `<strong>${selectedName}</strong> يداوم في:<br>🟢 ${cleanDays.join("، ")}`;
  } else {
    resultDiv.textContent = "لا توجد بيانات لهذا الاسم.";
  }
}