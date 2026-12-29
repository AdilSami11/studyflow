import StatsSection from "../components/dashboard/StatsSection";
import WelcomeSection from "../components/dashboard/WelcomeSection";

const DashboardPage = () => {
  return (
    <>
      <div className="space-y-3 py-2">
        <WelcomeSection />
        <StatsSection />
        {/* Today's tasks */}
        {/* Subject progress */}
      </div>
    </>
  );
};

export default DashboardPage;
