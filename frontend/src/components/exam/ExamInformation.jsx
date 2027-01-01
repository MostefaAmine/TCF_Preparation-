export default function ExamInformation({ info }) {
  const rows = [
    { label: 'Nom', value: info.nom },
    { label: 'Prénom', value: info.prenom },
    { label: "Date de l'examen", value: info.dateExamen },
    { label: "Type d'examen", value: info.typeExamen },
    { label: "Numéro d'examen", value: info.numeroExamen },
  ];

  return (
    <section
      aria-label="Informations de l'examen"
      className="bg-[#FFFFFF] border border-[#C8C8C8]"
    >
      <div className="bg-[#F1F1F1] border-b border-[#C8C8C8] px-3 py-2">
        <h2 className="text-[13px] font-bold text-[#222222]">
          Informations de l&apos;examen
        </h2>
      </div>

      <dl className="divide-y divide-[#C8C8C8]">
        {rows.map((row) => (
          <div
            key={row.label}
            className="px-3 py-2 flex items-center justify-between gap-3 text-[12.5px]"
          >
            <dt className="text-[#222222]/75 shrink-0">{row.label}</dt>
            <dd className="font-bold text-[#222222] text-right truncate">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
