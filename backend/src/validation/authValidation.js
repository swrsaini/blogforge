import z from 'zod';

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

export const registerSchema = z.object({
    username: z.string().min(3, 'Username should be atleast 3 characters long'),
    email: z.email('Invalid email format'),
    fullname: z.string().min(3, 'fullname should be atleast 3 character long'),
    password: z.string().regex(passwordRegex, 'Password should be atleast 8 characters long and a mix of uppercase, lowercase, namber, and special characters')
})

export const loginSchema = z.object({
    username: z.string().min(3),
    password: z.string().regex(passwordRegex, 'Password should be atleast 8 characters long and a mix of uppercase, lowercase, namber, and special characters')
})