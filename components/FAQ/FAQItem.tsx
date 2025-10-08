type FaqData = {
  activeFaq: number;
  id: number;
  handleFaqToggle: (id: number) => void;
  quest: string;
  ans: string;
};

const FAQItem = ({ faqData }: { faqData: FaqData }) => {
  const { activeFaq, id, handleFaqToggle, quest, ans } = faqData;

  const isOpen = activeFaq === id;
  const buttonId = `faq-button-${id}`;
  const panelId = `faq-panel-${id}`;

  return (
    <div
      className="flex flex-col border-b border-stroke last-of-type:border-none dark:border-strokedark"
      role="listitem"
    >
      <button
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => handleFaqToggle(id)}
        className="flex w-full items-center justify-between px-6 py-5 text-left text-metatitle3 font-medium text-black dark:text-white lg:px-9 lg:py-7.5 focus:outline-none focus-visible:ring focus-visible:ring-primary"
      >
        <span>{quest}</span>

        {isOpen ? (
          <svg
            width="18"
            height="4"
            viewBox="0 0 18 4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M17.1666 0.833374H0.833313V3.16671H17.1666V0.833374Z"
              fill="currentColor"
            />
          </svg>
        ) : (
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M7.83331 7.83337V0.833374H10.1666V7.83337H17.1666V10.1667H10.1666V17.1667H7.83331V10.1667H0.833313V7.83337H7.83331Z"
              fill="currentColor"
            />
          </svg>
        )}
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`overflow-hidden px-6 pt-0 text-sm text-gray-700 transition-all duration-300 dark:text-gray-300 lg:px-9 ${
          isOpen ? "block pb-5 lg:pb-7.5" : "hidden"
        }`}
      >
        <p>{ans}</p>
      </div>
    </div>
  );
};

export default FAQItem;
