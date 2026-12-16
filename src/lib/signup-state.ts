export type SignupState = {
    status: "idle" | "sent" | "invalid" | "error" | "limited" | "busy";
}