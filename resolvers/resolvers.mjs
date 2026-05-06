const API_URL = process.env.API_COLOMBIA;

async function getData(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error("Error al consultar API-Colombia");
  }

  return response.json();
}

export const resolvers = {
  Query: {
    departments: async () => {
      return await getData("/Department");
    },

    department: async (_, { id }) => {
      return await getData(`/Department/${id}`);
    },

    cities: async () => {
      return await getData("/City");
    },

    city: async (_, { id }) => {
      return await getData(`/City/${id}`);
    },
   }
};