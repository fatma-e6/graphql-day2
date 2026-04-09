import { promisify } from "util";
import jwt from "jsonwebtoken";

export async function checkAuth(req) {
  try {
    let token = "";
    // قراءة الهيدر سواء كان "authorization" أو "Authorization"
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (authHeader) {
      // تنظيف التوكين: حذف Bearer (لو وجدت) وحذف أي مسافات في الأول أو الآخر
      token = authHeader.replace(/Bearer/gi, "").trim();
    }

    if (!token) return null;

    // التأكد من استخدام نفس الـ Secret المستخدم في اللوجن
    const decoded = await promisify(jwt.verify)(token, "secret_key");
    return decoded; 
  } catch (err) {
    console.log("Auth Error Details:", err.message); 
    return null; 
  }
} 


// export async function checkAuth(req) {
//   try {
//     let cookies = cookie.parse(req.headers.cookie || "");
//     let token = cookies.token;

//     if (!token) {
//       return {};
//     } else {
//       var decoded = await promisify(jwt.verify)(token, process.env.SECRET || "secret_key");
//       return decoded;
//     }
//   } catch (err) {
//     return {};
//   }
// }
