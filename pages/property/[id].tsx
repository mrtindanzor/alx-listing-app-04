import PropertyDetail from "@/components/property/PropertyDetail";
import { PropertyProps } from "@/interfaces";
import { tryCatch } from "@/utils/utils";
import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function PropertyPage() {
  const [loading, setLoading] = useState(true)
  const [property, setProperty] = useState<PropertyProps|null>(null)

  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    if(!id) return setLoading(false)

    const fetchProperty = async () => {
      const [data] = await tryCatch(axios.get<PropertyProps>("/api/properties/${id}"))
      
      if(!data) return setLoading(false)
      setProperty(data.data)
      setLoading(false)
    }

    fetchProperty()
  }, [id])


  if(loading) return null
  if (!property) return <p>Property not found</p>;

  return (
    <div>
      <PropertyDetail property={property} />
    </div>
  );
}
