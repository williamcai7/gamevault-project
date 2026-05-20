import React from "react";

export default function GameDiscovery() {
  return (
      <main className="discovery-page container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-7 col-md-9">
          <h1 className="text-center">Game Discovery Survey</h1>

          <div className="mb-3">
            <label htmlFor="genre-input" className="form-label">Favorite Genre?</label>
            <form className="input-group gap-2">
              <input type="text" id="genre" className="form-control" placeholder="example: shooter"/>
              <button type="button" className="btn btn-primary">Next</button>
            </form>
          </div>

        </div>
      </div>
    </main>
  )
}