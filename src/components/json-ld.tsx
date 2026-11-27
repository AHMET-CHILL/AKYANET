/**
 * JSON-LD betiği. "<" kaçırılır: veri içindeki bir metin </script> ile
 * betiği kapatamaz (Next JSON-LD kılavuzundaki öneri).
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
  );
}
