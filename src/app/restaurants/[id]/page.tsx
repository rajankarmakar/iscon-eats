import { Navbar } from "@/components/Navbar";
import { RestaurantDetail } from "@/components/RestaurantDetail";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function RestaurantDetailPage({ params }: PageProps) {
  const { id } = await params;
  return (
    <>
      <Navbar />
      <RestaurantDetail id={id} />
    </>
  );
}
