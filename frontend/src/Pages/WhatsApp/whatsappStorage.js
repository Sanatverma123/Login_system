
const KEYS = {
  campaigns: "whatsappCampaigns",
  templates: "whatsappTemplates",
  contacts: "whatsappContacts",
  accounts: "whatsappAccounts",
  logs: "whatsappCampaignLogs",
  groups: "whatsappGroups",
};

// Read data from LocalStorage
export const getStorageData = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error(`Error reading ${key}:`, error);
    return [];
  }
};

// Save data to LocalStorage
export const saveStorageData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error saving ${key}:`, error);
    return false;
  }
};

// Campaign functions
export const getCampaigns = () =>
  getStorageData(KEYS.campaigns);

export const saveCampaigns = (data) =>
  saveStorageData(KEYS.campaigns, data);

export const addCampaign = (campaign) => {
  const campaigns = getCampaigns();

  campaigns.unshift(campaign);

  return saveCampaigns(campaigns);
};

// Template functions
export const getTemplates = () =>
  getStorageData(KEYS.templates);

export const saveTemplates = (data) =>
  saveStorageData(KEYS.templates, data);

export const addTemplate = (template) => {
  const templates = getTemplates();

  templates.unshift(template);

  return saveTemplates(templates);
};

// Contact functions
export const getContacts = () => {
  const whatsappContacts = getStorageData(KEYS.contacts);
  const customers = getStorageData("customers");

  return whatsappContacts.length
    ? whatsappContacts
    : customers;
};

// Account functions
export const getAccounts = () =>
  getStorageData(KEYS.accounts);

// Group functions
export const getGroups = () =>
  getStorageData(KEYS.groups);

// Campaign Logs
export const getCampaignLogs = () =>
  getStorageData(KEYS.logs);

export const saveCampaignLogs = (data) =>
  saveStorageData(KEYS.logs, data);

// Generate Campaign ID
export const generateCampaignId = () => {
  const campaigns = getCampaigns();

  const numbers = campaigns.map((item) => {
    const match = String(item.campaignId || "").match(/WC-(\d+)/);
    return match ? Number(match[1]) : 0;
  });

  const nextNumber = Math.max(0, ...numbers) + 1;

  return `WC-${String(nextNumber).padStart(3, "0")}`;
};

// Export keys
export { KEYS };
