"use client";

import type React from "react";
import { Loader2, AlertCircle, FileX, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "loading" | "error" | "empty" | "success";

interface StatusStateProps {
  status: Status;
  title?: string;
  message?: string;
  description?: string;
  icon?: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  animated?: boolean;
}

const StatusState: React.FC<StatusStateProps> = ({
  status,
  title,
  message,
  description,
  icon,
  className,
  size = "md",
  showIcon = true,
  animated = true,
}) => {
  const getDefaultIcon = () => {
    switch (status) {
      case "loading":
        return (
          <Loader2 className={cn("animate-spin", getSizeClasses().icon)} />
        );
      case "error":
        return (
          <AlertCircle className={cn("text-red-500", getSizeClasses().icon)} />
        );
      case "empty":
        return <FileX className={cn("text-gray-400", getSizeClasses().icon)} />;
      case "success":
        return (
          <CheckCircle
            className={cn("text-green-500", getSizeClasses().icon)}
          />
        );
      default:
        return null;
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return {
          container: "p-4",
          icon: "h-4 w-4",
          title: "text-sm font-medium",
          message: "text-xs",
          description: "text-xs",
        };
      case "lg":
        return {
          container: "p-8",
          icon: "h-8 w-8",
          title: "text-xl font-semibold",
          message: "text-base",
          description: "text-sm",
        };
      default:
        return {
          container: "p-6",
          icon: "h-6 w-6",
          title: "text-lg font-medium",
          message: "text-sm",
          description: "text-sm",
        };
    }
  };

  const getDefaultTitle = () => {
    switch (status) {
      case "loading":
        return "Loading...";
      case "error":
        return "An error occurred";
      case "empty":
        return "No data available";
      case "success":
        return "Success";
      default:
        return "";
    }
  };

  const getDefaultMessage = () => {
    switch (status) {
      case "loading":
        return "Please wait a moment";
      case "error":
        return message || "Please try again later";
      case "empty":
        return "No records found";
      case "success":
        return message || "Operation completed successfully";
      default:
        return message || "";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "loading":
        return "text-blue-600";
      case "error":
        return "text-red-600";
      case "empty":
        return "text-gray-500";
      case "success":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  const sizeClasses = getSizeClasses();

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center bg-transparent rounded-lg border border-dashed border-gray-200 h-auto",
        sizeClasses.container,
        animated && status === "loading" && "animate-pulse",
        className
      )}
    >
      {showIcon && <div className="mb-3">{icon || getDefaultIcon()}</div>}

      {(title || getDefaultTitle()) && (
        <h3 className={cn(sizeClasses.title, getStatusColor(), "mb-2")}>
          {title || getDefaultTitle()}
        </h3>
      )}

      {(message || getDefaultMessage()) && (
        <p className={cn(sizeClasses.message, "text-muted-foreground mb-1")}>
          {getDefaultMessage()}
        </p>
      )}

      {description && (
        <p
          className={cn(
            sizeClasses.description,
            "text-muted-foreground opacity-75"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default StatusState;
