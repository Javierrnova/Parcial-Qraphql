export const typeDefs = `#graphql
#definicion de tipos

  type Department {
    id: ID
    name: String
    description: String
    cityCapitalId: Int
    municipalities: Int
    surface: Float
    population: Int
    phonePrefix: String
    countryId: Int
  }

  type City {
    id: ID
    name: String
    description: String
    surface: Float
    population: Int
    postalCode: String
    departmentId: Int
  }


  type Query {
    departments: [Department]
    department(id: ID!): Department

    cities: [City]
    city(id: ID!): City

  }

`;