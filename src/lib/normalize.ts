export function normalizeEmail(email: string): string {
    const trimInput = email.trim().toLowerCase();
    const atPos = trimInput.indexOf("@");

    if (atPos === -1) {
        return trimInput;
    }

    let local = trimInput.slice(0, atPos);
    const domain = trimInput.slice(atPos + 1);

    const plusPos = local.indexOf("+");

    if (plusPos <= 0) {
        return local + "@" + domain;
    }

    local = local.slice(0, plusPos);

    return local + "@" + domain;
}



export function isValidEmail(email: string): boolean {
    const trimmed = email.trim();

    if (trimmed === "" || trimmed.length > 254) {
        return false;
    }

    if (trimmed.includes(" ")) {
        return false;
    }

    const atPos = trimmed.indexOf("@");

    if (atPos <= 0 || atPos !== trimmed.lastIndexOf("@")) {
        return false;
    }

    const domain = trimmed.slice(atPos + 1);

    if (!domain.includes(".") || domain.startsWith(".") || domain.endsWith(".")) {
        return false;
    }

    return true;
}


console.log(isValidEmail("a@b.co"));
console.log(isValidEmail("a@b"));
console.log(isValidEmail("a@@b.co"));
console.log(isValidEmail("a b@c.co"));
console.log(isValidEmail(""));
console.log(isValidEmail("ada+ho me@example.com"));
console.log(isValidEmail("a@.co"));