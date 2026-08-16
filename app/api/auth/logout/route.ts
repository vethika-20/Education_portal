import { signOut } from "@/auth";
import { ok, serverError } from "@/lib/utils/api";

export async function POST() {
    try {
        await signOut({ redirect: false });
        return ok({ message: "Logged out" });
    } catch (error) {
        console.error("logout_error", error);
        return serverError();
    }
}
