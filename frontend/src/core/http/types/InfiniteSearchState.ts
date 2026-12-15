export type InfiniteSearchState = {
    showLoader: boolean;
    isSearching: boolean;
    isLoadingMore: boolean;
    hasMore: boolean | undefined;
    handleLoadMore: () => void;
    handleSearchChange: (value: string) => void;
};
