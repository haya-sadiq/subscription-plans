import "./App.css";
import SubscriptionPlan from "./components/subscription-plan-card";

const subscriptionPlansData = [
  {
    planType: "Basic",
    price: 0,
    member: "5 Members",
    workspace: "2 Workspaces",
    storage: "2GB Storage",
    btnText: "Start Now",
    btnClass: "bg-[#C8E6D5] text-[#4CAF7D]",
  },
  {
    planType: "Advanced",
    price: 20,
    member: "20 Members",
    workspace: "5 Workspaces",
    storage: "10GB Storage",
    btnText: "Subscribe Now",
    btnClass: "bg-[#4CAF7D] text-white",
  },
  {
    planType: "Professional",
    price: 50,
    member: "Unlimited Members",
    workspace: "Unlimited Workspaces",
    storage: "Unlimited Storage",
    btnText: "Subscribe Now",
    btnClass: "bg-[#C8E6D5] text-[#4CAF7D]",
  },
  //   {
  //   planType: "Professional",
  //   price: 50,
  //   member: "Unlimited Members",
  //   workspace: "Unlimited Workspaces",
  //   storage: "Unlimited Storage",
  //   btnText: "Subscribe Now",
  //   btnClass: "bg-[#C8E6D5] text-[#4CAF7D]",
  // },
];

function App() {
  return (
    <div className="bg-linear-to-r from-[#11998e] to-[#B3FFAB] w-[85%]  grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center my-15 p-8 lg:p-15 mx-auto">
      {subscriptionPlansData.map((item, index) => {
        const {
          planType,
          price,
          member,
          workspace,
          storage,
          btnText,
          btnClass,
        } = item;
        return (
          <SubscriptionPlan
            planType={planType}
            price={price}
            member={member}
            workspace={workspace}
            storage={storage}
            btnText={btnText}
            btnClass={btnClass}
            key={index}
          />
        );
      })}

      {/* <SubscriptionPlan
        planType="Basic"
        price={0}
        member="5 Members"
        workspace="2 Workspaces"
        storage="2GB Storage"
        btnText="Start Now"
        btnClass="bg-[#C8E6D5] text-[#4CAF7D]"
      />

      <SubscriptionPlan
        planType="Advanced"
        price={20}
        member="20 Members"
        workspace="5 Workspaces"
        storage="10GB Storage"
        btnText="Subscribe Now"
        btnClass="bg-[#4CAF7D] text-white"
      />

      <SubscriptionPlan
        planType="Professional"
        price={50}
        member="Unlimited Members"
        workspace="Unlimited Workspaces"
        storage="Unlimited Storage"
        btnText="Subscribe Now"
        btnClass="bg-[#C8E6D5] text-[#4CAF7D]"
      /> */}
    </div>
  );
}

export default App;
