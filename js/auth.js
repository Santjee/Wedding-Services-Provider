(function () {
  "use strict";

  const accounts = {
    customer: {
      storageKey: "customer_profile",
      destination: "customer/dashboard.html"
    },
    vendor: {
      storageKey: "vendor_profile",
      destination: "vendor/dashboard.html"
    }
  };

  window.WeddingAuth = {
    getSession: () => window.WeddingStorage.get("wedding_session", null),
    setSession: (session) => window.WeddingStorage.set("wedding_session", session),
    clearSession: () => window.WeddingStorage.remove("wedding_session"),
    signIn(role, email) {
      const account = accounts[role];
      const normalizedEmail = String(email || "").trim().toLowerCase();
      if (!account || !normalizedEmail) {
        return { success: false, message: "Choose an account type and enter your registered email." };
      }

      const profile = window.WeddingStorage.get(account.storageKey, null);
      if (!profile || typeof profile.email !== "string" || profile.email.trim().toLowerCase() !== normalizedEmail) {
        return {
          success: false,
          message: "No matching registered account was found in this browser. Check the account type and email."
        };
      }

      const session = {
        role,
        email: profile.email,
        name: profile.name || "",
        signedInAt: new Date().toISOString()
      };
      if (!window.WeddingStorage.set("wedding_session", session)) {
        return {
          success: false,
          message: "The account was found, but sign-in could not be saved in this browser. Check storage availability and try again."
        };
      }

      return { success: true, destination: account.destination };
    }
  };
})();
