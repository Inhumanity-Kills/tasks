/*Дан массив дат в формате "YYYY-MM-DD":
Нужно вернуть массив с только годом каждой даты.*/
const dates = ["2025-10-07", "2023-01-15", "2024-12-31"];
const result = dates.map(date => ({
    YYYY: date.slice(0,4),
    MM: date.slice(5,7),
    DD: date.slice(8)
}));
console.log(result);
