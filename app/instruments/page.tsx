import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";

async function WorksData() {
  const supabase = await createClient();
  const { data: works } = await supabase.from("works").select();

  // return <pre>{JSON.stringify(works, null, 2)}</pre>;
  return <p>{works}</p>
}

export default function Works() {
  return (
    <Suspense fallback={<div>Loading works...</div>}>
      <WorksData />
      
    </Suspense>
  );
}