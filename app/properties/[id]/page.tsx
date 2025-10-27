import Image from "next/image";
import ReservationSideBar from "@/app/components/properties/ReservationSideBar";

const PropertyDetailPage = () => {
  return (
    <main className="max-w-[1500px] mx-auto px-6">
      <div className="w-full h-[64vh] mb-4 overflow-hidden rounded-xl relative">
        <Image
          src="/Villas1.avif"
          alt="Villas"
          fill
          className="object-cover w-full h-full"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="py-6 pr-6 col-span-3">
          <h1 className="mb-4 text-4xl">Property Title</h1>
          <span className="mb-6 block text-lg lext-gray-600">
            4 Guests - 2 Bedrooms- 1 Bathroom
          </span>
          <hr className="border border-gray-300" />
          <div className="py-6 flex items-center space-x-4">
            <Image
              src="/profile_pic_1.jpg"
              width={50}
              height={50}
              className="rounded-full"
              alt="The user name"
            />
            <p><strong>JohnDoe</strong> is your host</p>
          </div>
          <hr className="border border-gray-300" />


          <p className="mt-6 text-lg">
                ldn;akndk;fnak;nfk;nakdnfpngpiwejpingksfnpnrspifbnip
          </p>
        </div>
        <ReservationSideBar />
      </div>
    </main>
  );
};

export default PropertyDetailPage;
