interface PageStubProps {
  name: string;
}

export default function PageStub({ name }: PageStubProps) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
      {name} page: coming in a later phase.
    </div>
  );
}