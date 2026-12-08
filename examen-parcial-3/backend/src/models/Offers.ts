import { Model, DataTypes } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize()

interface Offers extends Model{
    id_offers: number; //Clave primaria autoincremental.
    name: string; // Nombre obligatorio de 1 a 255 caracteres después de quitar los espacios de los extremos.
    code: string; //Texto de exactamente seis dígitos generado por el servidor. MySQL garantiza su unicidad, incluso entre cupones usados.
    discountPercentage:number; //Número entero de 1 a 100, ambos incluidos.
    isUsed: boolean;
};

const Offers = sequelize.define<Offers>(
    "Offers",
    {
        id_offers: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        },
        name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        },
        code: {
        type: DataTypes.STRING(6),
        allowNull: false,
        },
        isUsed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    },
    { tableName: "Offers",
    timestamps: false },
);

export default Offers;