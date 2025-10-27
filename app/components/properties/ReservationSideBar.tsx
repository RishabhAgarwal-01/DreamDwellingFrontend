const ReservationSideBar = () => {
  return (
    <aside className="mt-6 p-6 col-span-2 rounded-xl border border-gray-300 shadow-xl">
      <h2 className="mb-5 text-2xl">$500 per night</h2>

      <div className="mb-6 p-3 border border-gray-400 rounded-xl">
        <label className="mb-2 block font-bold text-xs">Guests</label>

        <select
          // value={guests}
          // onChange={(e) => setGuests(e.target.value)}
          className="w-full -ml-1 text-xm"
        >
          {/* {guestsRange.map(number => (
                        <option key={number} value={number}>{number}</option>
                    ))} */}
          <option>1</option>
          <option>2</option>
          <option>3</option>
        </select>
      </div>
      <div
        // onClick={performBooking}
        className="w-full mb-6 py-6 text-center text-white bg-airbnb hover:bg-airbnb-dark rounded-xl"
      >
        Book
      </div>

      <div className="mb-4 flex justify-between align-center">
                <p>$500 per  nights</p>

                <p>$1000</p>
            </div>

            <div className="mb-4 flex justify-between align-center">
                <p>Dream Dwelling fee</p>

                <p>$500</p>
            </div>

            <hr className="border border-gray-400"/>

            <div className="mt-4 flex justify-between align-center font-bold">
                <p>Total</p>

                <p>$1000</p>
            </div>
    </aside>
  );
};

export default ReservationSideBar;
