import SelectOption from "../../components/SelectOption";

export default function OrderDetailsPage() {
  return (
    <div className="bg-blue-600  px-3  py-2 ">
      <div className="flex  justify-between items-center mb-2">
        <h2 className="text-white font-semibold">Order Details</h2>
        <SelectOption listValue={["pending", "processing", "cancle"]} />
      </div>

      <div className="flex flex-row  gap-3 items-center">
        <div className="flex-1">
          <div className="flex gap-2">
            <h2 className="text-white">#45545 3 dec 2023</h2>
            <div className="flex gap-1">
              <span className="text-white">Deliver to</span>
              <span className="text-white">:</span>
              <span className="text-white">Raju khan</span>
            </div>
          </div>

          <div>
            <p className="text-white">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil,
              numquam sit itaque nobis quasi accusantium dolore fuga
              voluptatibus maiores aperiam! Hic nobis ex, nesciunt repellat sit
              itaque harum quisquam perferendis?
            </p>
            <div className="flex gap-1">
              <span className="text-white">Deliver to</span>
              <span className="text-white">:</span>
              <span className="text-white">Raju khan</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2 bg-blue-200">
              <img
                className="w-10 "
                src="https://images.unsplash.com/photo-1629125972679-3ce2e5567116?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              />
              <div className="flex flex-col gap-2">
                <h2 className="text-white font-semibold">Long Tshirt</h2>
                <div className="flex gap-2 flex-wrap">
                  <span>Brand : Easy</span>
                  <span>Quentity : 2</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 bg-blue-200">
              <img
                className="w-10 "
                src="https://images.unsplash.com/photo-1629125972679-3ce2e5567116?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              />
              <div className="flex flex-col gap-2">
                <h2 className="text-white font-semibold">Long Tshirt</h2>
                <div className="flex gap-2 flex-wrap">
                  <span>Brand : Easy</span>
                  <span>Quentity : 2</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 bg-blue-200">
              <img
                className="w-10 "
                src="https://images.unsplash.com/photo-1629125972679-3ce2e5567116?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              />
              <div className="flex flex-col gap-2">
                <h2 className="text-white font-semibold">Long Tshirt</h2>
                <div className="flex gap-2 flex-wrap">
                  <span>Brand : Easy</span>
                  <span>Quentity : 2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex-2 py-3 px-2 bg-blue-200">
          <div>
            <h2 className="text-white">Seller 1 Order : Pading</h2>
            <div className="flex gap-1 items-center-safe ">
              <img
                className="w-10 "
                src="https://images.unsplash.com/photo-1629125972679-3ce2e5567116?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              />
              <div>
                <h2 className="text-white"> Long Shirt</h2>
                <div className="flex gap-1  flex-wrap">
                  <span className="text-white">Brand : Easy</span>
                  <span className="text-white">Quentity : 2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
