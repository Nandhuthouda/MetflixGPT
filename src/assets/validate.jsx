export const  validate = (email,password) =>{
    const IsEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
    const IsPassword = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(password);

    if(!IsEmail) return "Your Email is Not Valid";
    if(!IsPassword) return "Your Password is Not Valid";

    return null;

}