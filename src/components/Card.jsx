const Card = () => {
  return (
    <div className="w-[384px] h-130.5 bg-white rounded-[20px] p-6 shadow-[8px_8px_0_0_#000]">
      <img src="Blog_Image.svg" alt="" />

      <section className="mt-6 flex flex-col gap-3 items-start">
        <button className="bg-[#F4D04E] py-1 px-3 rounded font-extrabold">Learning</button>
        <h5 className="font-medium">Published 21 Dec 2023</h5>
        <h2 className="font-extrabold text-2xl">HTML & CSS foundations</h2>
        <p className="text-[#6B6B6B] leading-6 font-medium">
          These languages are the backbone of every website, defining structure, content, and
          presentation.
        </p>
      </section>
      <div className="flex items-center gap-3 mt-6">
        <img src="userpic.svg" alt="profile picture" />
        <h3 className="font-extrabold">Greg Hooper</h3>
      </div>
    </div>
  );
};

export default Card;
