
export default function VolunteerForm() {
  return (
    <div className="w-full flex flex-col gap-6" dir="rtl">
      <input
        type="text"
        placeholder="الاسم"
        className="w-full border border-white bg-transparent p-3 text-white placeholder:text-white focus:outline-none"
      />

      <input
        type="email"
        placeholder="الإيميل"
        className="w-full border border-white bg-transparent p-3 text-white placeholder:text-white focus:outline-none"
      />

      <textarea
        placeholder="لماذا تريد أن تصبح متطوعًا؟"
        className="w-full h-32 border border-white bg-transparent p-3 text-white placeholder:text-white focus:outline-none resize-none"
      ></textarea>
    </div>
  );
}
