/* eslint-disable camelcase */
import type {
  IBulkCreationPriceTable,
  IBulkCreationPriceTableFormatterDTO,
  IListPriceTableDTO,
  IListPriceTableFiltersRepositoryDTO,
  IUpdatePriceTableFormatterDTO
} from '../../dtos';
import type { PriceTable } from '../../entities/PriceTable.entity';

export class PriceTableFormatter {
  public static listAll(priceTables: PriceTable[]): IListPriceTableDTO[] {
    return priceTables.map((priceTable) => ({
      id: priceTable.idNav,
      title: priceTable.title,
      company_price_tables: priceTable.companyPriceTables.map((companyPriceTable) => ({
        id: companyPriceTable.idNav,
        expired_at: companyPriceTable.expiredAt
      })),
      created_at: priceTable.createdAt,
      updated_at: priceTable.updatedAt
    }));
  }

  formatList(
    priceTables: PriceTable[],
    totalCount: number,
    filters: IListPriceTableFiltersRepositoryDTO
  ) {
    const TOTAL_PAGES = Math.ceil(totalCount / filters.per);

    const formatEndpoint = (page: number) => `/price-table?per=${filters.per}&page=${page}`;

    const formattedLinks = {
      prev: filters.page === 1 ? null : formatEndpoint(filters.page - 1),
      self: formatEndpoint(filters.page),
      next: filters.page === TOTAL_PAGES ? null : formatEndpoint(filters.page + 1),
      first: formatEndpoint(1),
      last: formatEndpoint(TOTAL_PAGES)
    };

    const formattedMeta = {
      current_page: filters.page,
      next_page: filters.page < TOTAL_PAGES ? filters.page + 1 : null,
      prev_page: filters.page > 1 ? filters.page - 1 : null,
      total_pages: TOTAL_PAGES,
      total_count: totalCount
    };

    return {
      data: PriceTableFormatter.listAll(priceTables),
      links: formattedLinks,
      meta: formattedMeta
    };
  }

  priceTableWithServiceItemAndPrices(priceTable: PriceTable) {
    return {
      id: priceTable.idNav,
      title: priceTable.title,
      created_at: priceTable.createdAt,
      updated_at: priceTable.updatedAt,
      company_price_tables: priceTable.companyPriceTables.map((companyPriceTable) => ({
        id: companyPriceTable.idNav,
        expired_at: companyPriceTable.expiredAt
      })),
      service_items: priceTable.serviceItemPrices.map((serviceItemPrice) => ({
        id: serviceItemPrice.serviceItem.idNav,
        title: serviceItemPrice.serviceItem.title,
        external_id: serviceItemPrice.serviceItem.externalId,
        updated_at: serviceItemPrice.serviceItem.updatedAt,
        service_item_price: {
          id: serviceItemPrice.idNav,
          price: serviceItemPrice.price,
          city: serviceItemPrice.city
            ? {
                id: serviceItemPrice.city.idNav,
                name: serviceItemPrice.city.name
              }
            : null,
          state: serviceItemPrice.state
            ? {
                id: serviceItemPrice.state.idNav,
                name: serviceItemPrice.state.name
              }
            : null
        },
        service_item_cost_price: priceTable.serviceItemCostPrices
          .filter((serviceItemCostPrice) => {
            return (
              serviceItemCostPrice.serviceItemCost.serviceItemId === serviceItemPrice.serviceItemId
            );
          })
          .map((serviceItemCostPrice) => ({
            id: serviceItemCostPrice.idNav,
            price: serviceItemCostPrice.price,
            city: serviceItemCostPrice.city
              ? {
                  id: serviceItemCostPrice.city.idNav,
                  name: serviceItemCostPrice.city.name
                }
              : null,
            state: serviceItemCostPrice.state
              ? {
                  id: serviceItemCostPrice.state.idNav,
                  name: serviceItemCostPrice.state.name
                }
              : null
          })),
        company_price_tables: priceTable.companyPriceTables.map((companyPriceTable) => ({
          id: companyPriceTable.idNav,
          expired_at: companyPriceTable.expiredAt
        }))
      }))
    };
  }

  updatePriceTable(data: IUpdatePriceTableFormatterDTO) {
    return {
      price_table: {
        id: data.priceTable.idNav,
        title: data.priceTable.title,
        created_at: data.priceTable.createdAt,
        updated_at: data.priceTable.updatedAt
      },
      company_price_table: data.companyPriceTable
        ? {
            id: data.companyPriceTable.idNav,
            expired_at: data.companyPriceTable.expiredAt,
            created_at: data.companyPriceTable.createdAt,
            updated_at: data.companyPriceTable.updatedAt
          }
        : {},
      service_item_price: data.serviceItemPrice
        ? {
            id: data.serviceItemPrice.idNav,
            price: data.serviceItemPrice.price,
            city: data.serviceItemPrice.city
              ? {
                  id: data.serviceItemPrice.city.idNav,
                  name: data.serviceItemPrice.city.name
                }
              : null,
            state: data.serviceItemPrice.state
              ? {
                  id: data.serviceItemPrice.state.idNav,
                  name: data.serviceItemPrice.state.name
                }
              : null,
            created_at: data.serviceItemPrice.createdAt,
            updated_at: data.serviceItemPrice.updatedAt
          }
        : {},
      service_item_cost_prices: data.serviceItemCostPrices.map((serviceItemCostPrice) => ({
        id: serviceItemCostPrice.idNav,
        price: serviceItemCostPrice.price,
        city: serviceItemCostPrice.city
          ? {
              id: serviceItemCostPrice.city.idNav,
              name: serviceItemCostPrice.city.name
            }
          : null,
        state: serviceItemCostPrice.state
          ? {
              id: serviceItemCostPrice.state.idNav,
              name: serviceItemCostPrice.state.name
            }
          : null,
        created_at: serviceItemCostPrice.createdAt,
        updated_at: serviceItemCostPrice.updatedAt
      }))
    };
  }

  BulkCreatePriceTable(
    bulkCreationPriceTable: IBulkCreationPriceTable
  ): IBulkCreationPriceTableFormatterDTO {
    return {
      fees: {
        imported_quantity: bulkCreationPriceTable.fees.importedQuantity,
        not_imported_quantity: bulkCreationPriceTable.fees.notImportedQuantity,
        failed_imports: bulkCreationPriceTable.fees.failedImports
      },
      costs: {
        imported_quantity: bulkCreationPriceTable.costs.importedQuantity,
        not_imported_quantity: bulkCreationPriceTable.costs.notImportedQuantity,
        failed_imports: bulkCreationPriceTable.costs.failedImports
      }
    };
  }
}
