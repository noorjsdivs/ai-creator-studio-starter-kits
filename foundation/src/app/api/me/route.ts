import { jsonError, requireUser } from "@/lib/http";

export async function GET() {
  try {
    const user = await requireUser();
    return Response.json({ user: { id: user.id, name: user.name, email: user.email, image: user.image } });
  } catch (error) {
    return jsonError(error);
  }
}
