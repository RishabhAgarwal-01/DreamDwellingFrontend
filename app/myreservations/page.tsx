import Image from "next/image";

const MyReservationsPage = () => {
    return (
        <main className="max-w-[1500px] mx-auto px-6 pb-6">
            <h1 className="text-center my-4 text-3xl font-bold tracking-tight text-gray-900">
                My Reservations
            </h1>

            <div className="space-y-4 mb-3">
                {/* {reservations.map((reservation: any) => { */}
                {/* return (               */}
                <div className="p-5 grid grid-cols-1 md:grid-cols-4 gap-4 shadow-md border border-gray-300 rounded-xl">
                    <div className="col-span-1">
                        <div className="relative overflow-hidden aspect-square rounded-xl shadow-md">
                            <Image
                                fill
                                src="/Villas1.avif"
                                alt="Beach house"
                                className="object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                            />
                        </div>
                    </div>

                    <div className="col-span-1 md:col-span-3 space-y-2">
                        <h2 className="text-2xl font-medium text-gray-900 mb-4">
                            Property Title
                        </h2>

                        <p className="text-gray-700">
                            <strong className="text-gray-900">Check-in Date:</strong> Start
                            Date
                        </p>
                        <p className="text-gray-700">
                            <strong className="text-gray-900">Check-out Date:</strong> End
                            Date
                        </p>
                        <p className="text-gray-700">
                            <strong className="text-gray-900">Number of Nights:</strong>{" "}
                            Number of Nights
                        </p>
                        <p className="text-gray-700">
                            <strong className="text-gray-900">Total Price:</strong> $Total
                            Price
                        </p>

                        {/* Have to be removed */}
                        <div  className="mt-6 inline-block cursor-pointer py-4 px-6 bg-airbnb text-white rounded-xl">
                            Go To Property
                        </div>
                        {/* 
                            <Link 
                                href={`/properties/${reservation.property.id}`}
                                className="mt-4 inline-block bg-airbnb text-white font-medium py-3 px-6 rounded-xl shadow hover:bg-airbnb-dark transition"
                            >
                                Go to Property
                            </Link>
                            */}
                    </div>
                </div>
                {/* ) */}
                {/* })} */}
            </div>

            
            
        </main>
    );
};

export default MyReservationsPage;
