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
    default:
      return null;
  }
};
