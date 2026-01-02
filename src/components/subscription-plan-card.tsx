// plan type
// price
// des
// members
// workspace
// storage

// btn component
import Button from "./button";

interface subscriptionPlan {
  planType: string;
  price: number;
  member: string;
  workspace: string;
  storage: string;
  btnText: string;
  btnClass: string;

}

function SubscriptionPlan(props: subscriptionPlan) {
  return (
    <div className="bg-gray-100 rounded-xl p-8 flex-1 shadow-md max-w-87.5 ">
      <p className="text-gray-900 text-2xl font-semibold mb-5">
        {props.planType}
      </p>
      <div className="mb-5 flex items-end">
        <p className="text-black text-5xl font-bold">${props.price}</p>
        <p className="text-gray-400 text-2xl">/month</p>
      </div>
      <p className="text-gray-600 text-sm mb-8 leading-relaxed">
        The perfect way to start and get used to our tools
      </p>
      <div className="space-y-4">
        <p className="text-sm font-medium">
          <span className="text-[#4CAF7D] mr-2 text-sm">
            <i className="fa-solid fa-check"></i>
          </span>
          {props.member}    
        </p>
        <p className="text-sm font-medium">
          <span className="text-[#4CAF7D] mr-2 text-sm">
            <i className="fa-solid fa-check"></i>
          </span>
          {props.workspace}
        </p>
        <p className="text-sm font-medium">
          <span className="text-[#4CAF7D] mr-2 text-sm">
            <i className="fa-solid fa-check"></i>
          </span>
          {props.storage}
        </p>
        <p className="text-sm font-medium">
          <span className="text-[#4CAF7D] mr-2 text-sm">
            <i className="fa-solid fa-check"></i>
          </span>
          Reports
        </p>
      </div>
      <Button btnText={props.btnText} btnClass={props.btnClass}/>
    </div>
  );
}

export default SubscriptionPlan;
