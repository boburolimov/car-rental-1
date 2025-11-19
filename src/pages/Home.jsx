import { useEffect } from "react";
import Header from "../components/header/Header";
import SelectCategory from "../components/home-components/SelectCategory";
import useAxios from "../hooks/useAxios";
import { useDispatch, useSelector } from "react-redux";
import { setData } from "../redux/cars-data-slice";

const Home = () => {
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.carsdata);
  const axios = useAxios();

  const getCars = async () => {
    let data = await axios({ url: "cars" });
    dispatch(setData(data.data));
  };
  useEffect(() => {
    getCars();
  }, []);
  console.log(data);

  return (
    <>
      <Header />
      <SelectCategory />

      <section className="all-cars mt-8">
        <div className="mycon grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
          {data &&
            data?.data.map((car) => (
              <div>
                <div key={car.id} className="bg-[#FAFAFA] rounded-lg p-4 w-[440px]">
                  <img src="src/images/cars-icon/Img.png" alt="" />
                  <div className="flex justify-between">
                    
                    <div className="mb-4">
                      <h3 className="text-xl font-bold">{car.name}</h3>
                      <p className="text-gray-600">{car.type}</p>
                    </div>

                    <div className="mb-4">
                      <p className="font-[700] text-[#5937E0] text-[24px]">
                        {car.pricePerDay}$
                      </p>
                      <p className="text-gray-500 text-sm">per day</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 text-center text-gray-700 font-medium gap-2">
                    <p className="flex">
                      {" "}
                      <img
                        className="h-5 w-5 mr-2"
                        src="src/images/cars-icon/gear-shift(1) 1.png"
                        alt="rasm"
                      />
                      {car.gearbox}
                    </p>
                    <p className="flex">
                      {" "}
                      <img
                        className="mr-2 w-5 h-5"
                        src="src/images/cars-icon/g17.png"
                        alt="rasm"
                      />
                      {car.fuel}
                    </p>
                    <p className="flex ">
                      <img
                        className=" w-5 h-5"
                        src="src/images/cars-icon/g1593.png"
                        alt="rasm"
                      />
                      Air Conditioner
                    </p>
                  </div>
                </div>
                <button className="w-[368px] h-[50px] bg-[#5937E0] rounded-lg text-white mt-4 block mx-auto hover:bg-[#4526b0] transition-colors duration-300">
                  View Details
                </button>
              </div>
            ))}
        </div>
      </section>
    </>
  );
};

export default Home;
