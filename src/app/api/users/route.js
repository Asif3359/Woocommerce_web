import { NextResponse } from "next/server";
import { users } from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const minAge = searchParams.get("minAge");

    // Build query dynamically
    const query = minAge ? { age: { $gte: parseInt(minAge) } } : {};

    const results = users.find(query, {
      sort: { _createdAt: -1 },
      limit: limit,
      skip: (page - 1) * limit,
    });

    return NextResponse.json({
      users: results,
      page,
      limit,
      total: results.length,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.email || !body.name) {
      return NextResponse.json(
        { error: "Email and name are required" },
        { status: 400 }
      );
    }

    const user = users.insert({
      ...body,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    if (error.message.includes("must be unique")) {
      return NextResponse.json(
        { error: "Email already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
