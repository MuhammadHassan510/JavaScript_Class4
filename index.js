let name = prompt("Hello What's Your Name Type In Please:");
let age = Number(prompt("To Check Eligibility For Applying US VISA Please Enter Your Age:"));

if (age >= 18) {
    let passport = prompt("Do You Have A Valid Passport? (yes/no):").toLowerCase();
    if (passport === "yes") {
        let bankBalance = Number(prompt("Please Enter Your Bank Balance In USD:"));
        if (bankBalance >= 5000) {
            console.log(`Congratulations ${name}! You are eligible to apply for a US visa.`);
        } else {
            console.log(`Sorry ${name}, you need a bank balance of at least $5000 to apply for a US visa.`);
        }
    } else {
        console.log(`Sorry ${name}, you need a valid passport to apply for a US visa.`);
    }
} else {
    console.log(`Sorry ${name}, you must be at least 18 years old to apply for a US visa.`);
}