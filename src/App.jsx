import { useEffect, useState } from "react";
import "./App.css";
import { ProductGrid } from "./ProductGrid";
import ApiService from "./service/api-service";

function App() {
  const [pageState, setPageState] = useState("initial");
  const [data, setData] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [nextPageLoading, setNextPageLoading] = useState(false);
  async function fetchData() {
    if (!nextPageLoading) setPageState("loading");
    const result = await ApiService.get("/public/randomproducts", {
      page: pageNo,
      limit: 9,
    });
    if (result.value) {
      setPageState("loaded");
      setNextPageLoading(false);
      setData((prev) => [...prev, ...result.value.data.data]);
      const totalPages = result.value.data.totalPages;
      if (pageNo < totalPages) {
        setHasMore(true);
      } else {
        setHasMore(false);
      }
      // console.log(`Has more ${hasMore} - ${totalPages} ${pageNo}`);
      /// Loaded
    } else {
      setPageState("error");
      //error
    }
  }

  let timeoutId;

  const debounce = (callback, delay = 400) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      callback();
    }, delay);
  };

  useEffect(() => {
    fetchData();

    return () => {
      /// clean up
    };
  }, [pageNo]);
  useEffect(() => {
    if (nextPageLoading) {
      setPageNo((pre) => pre + 1);
    }
    return () => {};
  }, [nextPageLoading]);

  useEffect(() => {
    let timeoutId;

    const handleScroll = () => {
      clearTimeout(timeoutId);

      timeoutId = setTimeout(() => {
        const reachedBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 200;

        if (reachedBottom && hasMore && !nextPageLoading) {
          setNextPageLoading(true);
          setPageNo((prev) => prev + 1);
        }
      }, 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, [hasMore, nextPageLoading]);
  return (
    <>
      <div className="product-container">
        <h3 className="page-title">Product Listing </h3>{" "}
        {pageState === "initial" ? (
          <div className="state-message initial">
            Welcome! Click the button to fetch a random cat.
          </div>
        ) : pageState === "error" ? (
          <div className="state-message error">
            Oops! Something went wrong while fetching the cat. Please try again.
          </div>
        ) : pageState === "loading" ? (
          <div className="state-message loading">Loading products...</div>
        ) : (
          <div>
            <ProductGrid data={data} />
            <center>
              <h2>{nextPageLoading ? "Next page is loading" : ""}</h2>
              <br />
              <br />
            </center>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
