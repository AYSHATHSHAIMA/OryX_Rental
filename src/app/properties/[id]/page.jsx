import PropertyDetailClient from "../../../components/PropertyDetailClient";

export default async function PropertyDetailPage({ params }) {
  const { id } = await params;

  return <PropertyDetailClient propertyId={id} />;
}
