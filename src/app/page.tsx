import { getSupabase } from "@/lib/supabase";
import { addEntry } from "./actions";

export const dynamic = "force-dynamic";

type Entry = {
  id: number;
  name: string;
  message: string;
  created_at: string;
};

export default async function Home() {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("guestbook")
    .select("id, name, message, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  const entries = (data ?? []) as Entry[];

  return (
    <main className="mx-auto max-w-xl p-8 font-sans">
      <h1 className="mb-2 text-2xl font-bold">해커톤 방명록</h1>
      <p className="mb-6 text-sm text-gray-500">
        Supabase 데이터베이스에 저장되고, Vercel에 배포된 페이지입니다.
      </p>

      <form action={addEntry} className="mb-8 flex flex-col gap-2">
        <input
          name="name"
          placeholder="이름"
          required
          className="rounded border px-3 py-2"
        />
        <textarea
          name="message"
          placeholder="한마디 남겨주세요"
          required
          rows={3}
          className="rounded border px-3 py-2"
        />
        <button
          type="submit"
          className="rounded bg-black px-4 py-2 text-white hover:bg-gray-800"
        >
          남기기
        </button>
      </form>

      {error && (
        <p className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">
          불러오기 오류: {error.message}
        </p>
      )}

      <ul className="flex flex-col gap-3">
        {entries.map((e) => (
          <li key={e.id} className="rounded border p-3">
            <div className="text-sm font-semibold">{e.name}</div>
            <div className="whitespace-pre-wrap">{e.message}</div>
            <div className="mt-1 text-xs text-gray-400">
              {new Date(e.created_at).toLocaleString("ko-KR")}
            </div>
          </li>
        ))}
        {entries.length === 0 && !error && (
          <li className="text-sm text-gray-400">아직 남긴 글이 없습니다.</li>
        )}
      </ul>
    </main>
  );
}
