import radiation_truck from "/radiation_truck.png";

export default function UCIL() {
	return (
		<div className="w-full h-dvh relative">
			<img className="w-full max-h-dvh object-cover " src={radiation_truck} alt="radiation truck" />

			<div className="absolute top-1/3 left-1/12 max-w-xs">
				<h2 className="text-5xl font-semibold text-white">Another Normal Scroll Section</h2>
			</div>

			<div className="bg-black w-full h-[200px] relative -top-1/12 rounded-t-[3rem] shadow-2xl">f</div>
		</div>
	);
}
