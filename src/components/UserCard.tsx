// UserCard.tsx
import React from "react";
import type { BaseProps } from "../types/BaseProps";
import type { UserProps } from "../types/BaseProps";

// Combine both types
type UserCardProps = BaseProps & UserProps;

const UserCard: React.FC<UserCardProps> = ({
  name,
  age,
  className,
  isVisible = true,
}) => {
  if (!isVisible) return null;

  return (
    <div className={`p-4 border rounded shadow-md ${className ?? ""}`}>
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-gray-600">Age: {age}</p>
    </div>
  );
};

export default UserCard;
