import React, { useState } from "react";

// Types
interface Tab {
    label: string;
    key: TabKey;
}

interface Condition {
    title: string;
    content: string;
}

interface Conditions {
    bookingInfo: Condition;
    cancellationPolicy: Condition;
}

type TabKey = "inclusions" | "exclusions" | "conditions";

// Constants
const TABS: Tab[] = [
    { label: "Inclusions", key: "inclusions" },
    { label: "Exclusions", key: "exclusions" },
    { label: "Conditions", key: "conditions" },
] as const;

const INCLUSIONS: string[] = [
    "Airport pick up and drop off",
    "Assistance at the airport",
    "Daily Breakfast",
    "Private luxury vehicle with A/C",
    "English speaking driver",
    "Kandy city tour - 2 hours",
    "Visit Temple of the Tooth Relic",
    "Visit Royal Botanic Gardens",
    "Visit Giragama Tea Factory",
    "Colombo City Tour - 2 Hours"
];

const EXCLUSIONS: string[] = [
    "International flights",
    "Visa fees",
    "Personal expenses",
    "Travel insurance",
    "Lunch and dinner",
    "Entrance fees to monuments",
    "Tips and gratuities",
    "Optional activities"
];

const CONDITIONS: Conditions = {
    bookingInfo: {
        title: "Booking information",
        content: "Once booking details are submitted by you, we will go ahead with the booking process. At this stage, we require a 20% payment from you. A booking confirmation will reach you after 48 hours of making the payment. A balance of 80% of the payment is required, 30 days prior to the tour start date. Then you may go ahead with applying for Visa."
    },
    cancellationPolicy: {
        title: "Cancellation Policy",
        content: "All travel offers listed on our website are discounted. As such, all orders are non-refundable, and cannot be used in conjunction with any other promotion. Thus, cancellations made less than 30 days before the tour start date and no-shows are non-refundable."
    }
};

// Sub-components
const TabButton: React.FC<{
    tab: Tab;
    isActive: boolean;
    onClick: (key: TabKey) => void;
}> = ({ tab, isActive, onClick }) => (
    <button
        onClick={() => onClick(tab.key)}
        className={`text-xl font-semibold p-2 rounded-xl transition-all duration-200
            ${isActive 
                ? "bg-white text-black shadow-sm" 
                : "text-[#7b819c] hover:text-black hover:bg-gray-50"
            }
            focus:outline-none focus:ring-2 `}
        type="button"
        role="tab"
        aria-selected={isActive}
    >
        {tab.label}
    </button>
);

const CheckIcon: React.FC<{ isExclusion?: boolean }> = ({ isExclusion = false }) => (
    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5
        ${isExclusion ? "bg-red-100" : "bg-green-100"}`}>
        {isExclusion ? (
            <svg 
                className="w-3 h-3 text-red-600" 
                fill="currentColor" 
                viewBox="0 0 20 20"
                aria-hidden="true"
            >
                <path 
                    fillRule="evenodd" 
                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" 
                    clipRule="evenodd" 
                />
            </svg>
        ) : (
            <svg 
                className="w-3 h-3 text-green-600" 
                fill="currentColor" 
                viewBox="0 0 20 20"
                aria-hidden="true"
            >
                <path 
                    fillRule="evenodd" 
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" 
                    clipRule="evenodd" 
                />
            </svg>
        )}
    </div>
);

const ListItem: React.FC<{ item: string; isExclusion?: boolean }> = ({ item, isExclusion = false }) => (
    <li className="flex items-start gap-3">
        <CheckIcon isExclusion={isExclusion} />
        <span className="text-gray-700 text-sm leading-relaxed">{item}</span>
    </li>
);

const ConditionsContent: React.FC = () => (
    <div className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
            {Object.values(CONDITIONS).map((condition, index) => (
                <div key={index}>
                    <h3 className="font-bold text-gray-900 text-lg mb-3">
                        {condition.title}
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        {condition.content}
                    </p>
                </div>
            ))}
        </div>
    </div>
);

const ListContent: React.FC<{ items: string[]; isExclusion?: boolean }> = ({ items, isExclusion = false }) => (
    <div className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <ul className="space-y-3" role="list">
            {items.map((item, index) => (
                <ListItem key={index} item={item} isExclusion={isExclusion} />
            ))}
        </ul>
    </div>
);

const TabNavigation: React.FC<{
    selectedTab: TabKey;
    onTabChange: (key: TabKey) => void;
}> = ({ selectedTab, onTabChange }) => (
    <div className="p-10 max-w-[30rem]">
        <div 
            className="flex rounded-xl p-2 gap-2 items-center bg-[#f3f3f3] text-[#7b819c]"
            role="tablist"
            aria-label="Coverage details tabs"
        >
            {TABS.map((tab) => (
                <TabButton
                    key={tab.key}
                    tab={tab}
                    isActive={selectedTab === tab.key}
                    onClick={onTabChange}
                />
            ))}
        </div>
    </div>
);

// Main component
const CoverageDetails: React.FC = () => {
    const [selectedTab, setSelectedTab] = useState<TabKey>("inclusions");

    const handleTabChange = (key: TabKey) => {
        setSelectedTab(key);
    };

    const renderContent = () => {
        switch (selectedTab) {
            case "conditions":
                return <ConditionsContent />;
            case "exclusions":
                return <ListContent items={EXCLUSIONS} isExclusion={true} />;
            case "inclusions":
            default:
                return <ListContent items={INCLUSIONS} isExclusion={false} />;
        }
    };

    return (
        <div role="tabpanel" aria-labelledby={`tab-${selectedTab}`}>
            <TabNavigation selectedTab={selectedTab} onTabChange={handleTabChange} />
            {renderContent()}
        </div>
    );
};

export default CoverageDetails;