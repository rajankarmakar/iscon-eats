import { auth, currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Restaurant } from "@/models/Restaurant";
import {
  restaurantQuerySchema,
  createRestaurantSchema,
  escapeRegex,
} from "@/lib/validations";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);

    const parsed = restaurantQuerySchema.safeParse({
      search: searchParams.get("search") ?? "",
      division: searchParams.get("division") ?? "",
      district: searchParams.get("district") ?? "",
      upazila: searchParams.get("upazila") ?? "",
      page: searchParams.get("page") ?? "1",
      limit: searchParams.get("limit") ?? "12",
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid query parameters", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { search, division, district, upazila, page, limit } = parsed.data;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const query: any = {};

    if (search) {
      const escaped = escapeRegex(search);
      query.$or = [
        { name: { $regex: escaped, $options: "i" } },
        { address: { $regex: escaped, $options: "i" } },
        { phone: { $regex: escaped, $options: "i" } },
      ];
    }
    if (division) query.division = division;
    if (district) query.district = district;
    if (upazila) query.upazila = upazila;

    const total = await Restaurant.countDocuments(query);
    const restaurants = await Restaurant.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    return NextResponse.json({
      restaurants,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();

    const parsed = createRestaurantSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const user = await currentUser();
    const addedByName =
      user?.fullName ||
      user?.emailAddresses?.[0]?.emailAddress ||
      undefined;

    const restaurant = await Restaurant.create({
      name: data.name,
      address: data.address,
      division: data.division,
      district: data.district,
      upazila: data.upazila || undefined,
      phone: data.phone || undefined,
      imageUrl: data.imageUrl || undefined,
      mapUrl: data.mapUrl || undefined,
      addedBy: userId,
      addedByName,
    });

    return NextResponse.json(restaurant, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
