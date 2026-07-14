import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);

    // 1. መረጃው መሟላቱን ማረጋገጥ
    if (!body.email || !body.password) {
      throw createError({
        statusCode: 400,
        statusMessage: "Email and password are required",
      });
    }

    // 2. ተጠቃሚውን በኢሜይል መፈለግ
    const user = await prisma.user.findUnique({
      where: {
        email: body.email,
      },
    });

    // 3. ተጠቃሚው ካልተገኘ
    if (!user) {
      throw createError({
        statusCode: 404,
        statusMessage: "Account not found! Please register first.",
      });
    }

    // 4. የገቡት ፓስወርድ ከዳታቤዙ ጋር መመሳሰሉን ማረጋገጥ
    const isPasswordCorrect = await bcrypt.compare(body.password, user.password);

    if (!isPasswordCorrect) {
      throw createError({
        statusCode: 401,
        statusMessage: "Incorrect Password! Please try again.",
      });
    }

    // 5. ስኬታማ ከሆነ አስፈላጊውን ዳታ መመለስ
    // ማሳሰቢያ፡ እዚህ ጋር Token (JWT) መጨመር ትችላለህ
    return {
      success: true,
      token: "dummy-jwt-token-for-now", // ለጊዜው የተሰጠ ቶከን
      userId: user.id,
      fullName: user.fullName,
      role: user.role, 
      message: "Login successful",
    };

  } catch (error: any) {
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || "Internal Server Error",
    });
  }
});