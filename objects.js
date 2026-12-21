const book = {
  title: "Мастер и Маргарита",
  author: "Булгаков М.А.",
  year: 1967,
  pages: 480,
  available: true,
  info() {
    return `«${this.title}», ${this.author}, ${this.year} г., ${this.pages} стр.`;
  }
};
console.log("4.1", book.info());
const { title, author, rating = 0 } = book;
console.log("4.2 title:", title);
console.log("4.2 author:", author);
console.log("4.2 rating (дефолт):", rating); 
const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
];
const passedNames = students
  .filter(s => s.passed)
  .map(s => s.name);
console.log("4.3 Сдали экзамен:", passedNames);
const topStudent = students.find(s => s.grade > 4.5);
console.log("4.3 Лучший студент:", topStudent.name, "—", topStudent.grade);
const groupAverage = students.reduce((sum, s) => sum + s.grade, 0) / students.length;
console.log("4.3 Средний балл группы:", groupAverage.toFixed(2));
function mergeUsers(user1, user2) {
  return { ...user1, ...user2 }; 
}
const u1 = { name: "Иван", age: 20, city: "Казань" };
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" };
console.log("4.4 Объединённый объект:", mergeUsers(u1, u2));
function countByField(arr, field) {
  return arr.reduce((acc, item) => {
    const value = item[field];
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
}
console.log("4.5 Подсчёт по полю 'passed':", countByField(students, "passed"));
