import { IconProps } from "@/types/components";
import React from "react";

export const Icon: React.FC<IconProps> = ({
  iconName,
  iconColor = "currentColor",
}) => {
  switch (iconName) {
    case "dashboard":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill={iconColor}
        >
          <path
            d="M5.92 11.4697C7.33 11.4697 8.46 12.6107 8.46 14.0307V17.4397C8.46 18.8497 7.33 19.9997 5.92 19.9997H2.54C1.14 19.9997 0 18.8497 0 17.4397V14.0307C0 12.6107 1.14 11.4697 2.54 11.4697H5.92ZM17.4601 11.4697C18.8601 11.4697 20.0001 12.6107 20.0001 14.0307V17.4397C20.0001 18.8497 18.8601 19.9997 17.4601 19.9997H14.0801C12.6701 19.9997 11.5401 18.8497 11.5401 17.4397V14.0307C11.5401 12.6107 12.6701 11.4697 14.0801 11.4697H17.4601ZM5.92 0C7.33 0 8.46 1.15 8.46 2.561V5.97C8.46 7.39 7.33 8.53 5.92 8.53H2.54C1.14 8.53 0 7.39 0 5.97V2.561C0 1.15 1.14 0 2.54 0H5.92ZM17.4601 0C18.8601 0 20.0001 1.15 20.0001 2.561V5.97C20.0001 7.39 18.8601 8.53 17.4601 8.53H14.0801C12.6701 8.53 11.5401 7.39 11.5401 5.97V2.561C11.5401 1.15 12.6701 0 14.0801 0H17.4601Z"
            fill={iconColor}
          />
        </svg>
      );
    case "users":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="17"
          viewBox="0 0 22 17"
          fill="none"
        >
          <path
            d="M16.8878 7.39679C18.2828 7.20079 19.3568 6.00479 19.3598 4.55579C19.3598 3.12779 18.3188 1.94379 16.9538 1.71979"
            stroke={iconColor}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M18.7286 10.7504C20.0796 10.9524 21.0226 11.4254 21.0226 12.4004C21.0226 13.0714 20.5786 13.5074 19.8606 13.7814"
            stroke={iconColor}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M10.8868 11.1639C7.6728 11.1639 4.9278 11.6509 4.9278 13.5959C4.9278 15.5399 7.6558 16.0409 10.8868 16.0409C14.1008 16.0409 16.8448 15.5589 16.8448 13.6129C16.8448 11.6669 14.1178 11.1639 10.8868 11.1639Z"
            stroke={iconColor}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M10.8868 8.388C12.9958 8.388 14.7058 6.679 14.7058 4.569C14.7058 2.46 12.9958 0.75 10.8868 0.75C8.7778 0.75 7.06778 2.46 7.06778 4.569C7.05981 6.671 8.7568 8.381 10.8588 8.388H10.8868Z"
            stroke={iconColor}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M4.8849 7.39679C3.4889 7.20079 2.4159 6.00479 2.4129 4.55579C2.4129 3.12779 3.4539 1.94379 4.8189 1.71979"
            stroke={iconColor}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M3.044 10.7504C1.693 10.9524 0.75 11.4254 0.75 12.4004C0.75 13.0714 1.194 13.5074 1.912 13.7814"
            stroke={iconColor}
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );
    case "settings":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M18 18V19.5H19.845C19.4258 19.973 18.9107 20.3514 18.334 20.61C17.7572 20.8686 17.1321 21.0016 16.5 21C15.307 20.9986 14.1632 20.5241 13.3196 19.6804C12.476 18.8368 12.0014 17.693 12 16.5H10.5C10.4976 17.72 10.8678 18.9117 11.5613 19.9155C12.2547 20.9193 13.2383 21.6873 14.3802 22.1168C15.5222 22.5462 16.768 22.6166 17.9511 22.3185C19.1341 22.0204 20.1979 21.3681 21 20.4487V22.5H22.5V18H18ZM16.5 10.5C15.6476 10.5044 14.8057 10.6895 14.03 11.0431C13.2544 11.3967 12.5625 11.9107 12 12.5513V10.5H10.5V15H15V13.5H13.155C13.5743 13.027 14.0893 12.6486 14.6661 12.39C15.2428 12.1314 15.868 11.9984 16.5 12C17.6931 12.0014 18.8368 12.4759 19.6805 13.3196C20.5241 14.1632 20.9986 15.307 21 16.5H22.5C22.498 14.9093 21.8652 13.3843 20.7405 12.2596C19.6157 11.1348 18.0907 10.502 16.5 10.5Z"
            fill="#6C757D"
          />
          <path
            d="M9 21H4.5V18H6V16.5H4.5V12.75H6V11.25H4.5V7.5H6V6H4.5V3H18V9H19.5V3C19.5 2.60218 19.342 2.22064 19.0607 1.93934C18.7794 1.65804 18.3978 1.5 18 1.5H4.5C4.10218 1.5 3.72064 1.65804 3.43934 1.93934C3.15804 2.22064 3 2.60218 3 3V6H1.5V7.5H3V11.25H1.5V12.75H3V16.5H1.5V18H3V21C3 21.3978 3.15804 21.7794 3.43934 22.0607C3.72064 22.342 4.10218 22.5 4.5 22.5H9V21Z"
            fill="#6C757D"
          />
        </svg>
      );
    case "activity":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M9.59151 15.2068C13.2805 15.2068 16.4335 15.7658 16.4335 17.9988C16.4335 20.2318 13.3015 20.8068 9.59151 20.8068C5.90151 20.8068 2.74951 20.2528 2.74951 18.0188C2.74951 15.7848 5.88051 15.2068 9.59151 15.2068Z"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M9.59157 12.0198C7.16957 12.0198 5.20557 10.0568 5.20557 7.63479C5.20557 5.21279 7.16957 3.24979 9.59157 3.24979C12.0126 3.24979 13.9766 5.21279 13.9766 7.63479C13.9856 10.0478 12.0356 12.0108 9.62257 12.0198H9.59157Z"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M16.4832 10.8816C18.0842 10.6566 19.3172 9.28259 19.3202 7.61959C19.3202 5.98059 18.1252 4.62059 16.5582 4.36359"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M18.5955 14.7322C20.1465 14.9632 21.2295 15.5072 21.2295 16.6272C21.2295 17.3982 20.7195 17.8982 19.8955 18.2112"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );
    case "bar-chart":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M7.37158 10.2017V17.0619"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M12.0381 6.91913V17.0618"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M16.6284 13.8268V17.0619"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M16.6857 2H7.31429C4.04762 2 2 4.31208 2 7.58516V16.4148C2 19.6879 4.0381 22 7.31429 22H16.6857C19.9619 22 22 19.6879 22 16.4148V7.58516C22 4.31208 19.9619 2 16.6857 2Z"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );
    case "file-text":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M15.7161 16.2234H8.49609"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M15.7161 12.0369H8.49609"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M11.2511 7.86011H8.49609"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M15.9085 2.7498C15.9085 2.7498 8.23149 2.7538 8.21949 2.7538C5.45949 2.7708 3.75049 4.5868 3.75049 7.3568V16.5528C3.75049 19.3368 5.47249 21.1598 8.25649 21.1598C8.25649 21.1598 15.9325 21.1568 15.9455 21.1568C18.7055 21.1398 20.4155 19.3228 20.4155 16.5528V7.3568C20.4155 4.5728 18.6925 2.7498 15.9085 2.7498Z"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );
    case "alert-circle":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M15.9085 2.74976C15.9085 2.74976 8.23149 2.75376 8.21949 2.75376C5.45949 2.77076 3.75049 4.58676 3.75049 7.35676V16.5528C3.75049 19.3368 5.47249 21.1598 8.25649 21.1598C8.25649 21.1598 15.9325 21.1568 15.9455 21.1568C18.7055 21.1398 20.4155 19.3228 20.4155 16.5528V7.35676C20.4155 4.57276 18.6925 2.74976 15.9085 2.74976Z"
            stroke="#6C757D"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M14.2385 14L10.1489 18.3855"
            stroke="#6C757D"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M14.3855 18.2377L10 14.1482"
            stroke="#6C757D"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M6.5 12H18"
            stroke="#6C757D"
            stroke-width="0.4"
            stroke-linecap="round"
          />
          <path
            d="M9 8.6L11 10.2L14 6"
            stroke="#6C757D"
            stroke-width="0.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
};
