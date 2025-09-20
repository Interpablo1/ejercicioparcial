// src/validation.ts
export function validateUsername(username: any): boolean {
    if (typeof username !== "string") return false;
    return username.length >= 3 && username.length <= 12;
  }
  
  export function validatePassword(password: any): boolean {
    if (typeof password !== "string") return false;
    return password.length >= 8 && password.length <= 16;
  }
  
  export function validateAge(age: any): boolean {
    let num: number;
    if (typeof age === "string") {
      if (age.trim() === "") return false;
      num = Number(age);
    } else {
      num = age;
    }
  
    if (Number.isNaN(num)) return false;
    return num >= 18 && num <= 99;
  }
  